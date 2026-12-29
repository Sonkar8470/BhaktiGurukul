import type { NestExpressApplication } from '@nestjs/platform-express';
import { Test } from '@nestjs/testing';
import { existsSync, readdirSync } from 'fs';
import sharp from 'sharp';
import request from 'supertest';
import { DataSource } from 'typeorm';
import { AppModule } from '../src/app.module';
import { EmailService } from '../src/common/services/email.service';
import { setupApp } from '../src/common/http/setup-app';
import migrationSource from '../src/database/data-source';

/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access */

const MOBILE = '9000000001';
const SETUP_KEY = 'e2e-only-setup-key-123456789';
const admin = {
  email: 'admin@example.com',
  mobile: MOBILE,
  name: 'Test Admin',
  pin: '1234',
};
const course = {
  title: 'Gita for Teens',
  description: 'Stories and lessons',
  category: 'gita',
  duration: '8 weeks',
};

describe('Bhakti Gurukul API', () => {
  let app: NestExpressApplication;
  let db: DataSource;
  let cookies: string[] = [];
  let lastOtp = '';
  let ip = 1;

  // Each call comes from a new address, so rate limits do not mix between tests.
  const send = (
    method: 'get' | 'post' | 'put' | 'patch' | 'delete',
    url: string,
    from = `10.0.${Math.floor(ip / 250)}.${(ip++ % 250) + 1}`,
  ) => request(app.getHttpServer())[method](url).set('X-Forwarded-For', from);
  const asAdmin = (...args: Parameters<typeof send>) =>
    send(...args).set('Cookie', cookies);
  const readCookies = (res: request.Response) =>
    (res.get('Set-Cookie') ?? []).map((c) => c.split(';')[0]);
  const wrong = (otp: string) => (otp === '111111' ? '222222' : '111111');

  beforeAll(async () => {
    await migrationSource.initialize();
    await migrationSource.dropDatabase();
    await migrationSource.runMigrations();
    await migrationSource.destroy();

    const module = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(EmailService)
      .useValue({
        sendOtpEmail: (_email: string, otp: string) => {
          lastOtp = otp;
          return Promise.resolve();
        },
      })
      .compile();
    app = module.createNestApplication<NestExpressApplication>();
    setupApp(app);
    await app.init();
    db = app.get(DataSource);
  });

  afterAll(async () => {
    await app?.close();
  });

  describe('first admin', () => {
    it('needs the setup key', async () => {
      await send('post', '/admin/users/super_admin').send(admin).expect(403);
      await send('post', '/admin/users/super_admin')
        .set('x-setup-key', 'wrong')
        .send(admin)
        .expect(403);
    });

    it('is refused when SETUP_KEY is not set on the server', async () => {
      delete process.env.SETUP_KEY;
      await send('post', '/admin/users/super_admin')
        .set('x-setup-key', '')
        .send(admin)
        .expect(403);
      process.env.SETUP_KEY = SETUP_KEY;
    });

    it('is created once, with the key', async () => {
      const make = () =>
        send('post', '/admin/users/super_admin')
          .set('x-setup-key', SETUP_KEY)
          .send(admin);
      await make().expect(201);
      await make().expect(409);
    });
  });

  describe('login', () => {
    it('goes PIN -> email OTP -> new PIN -> full access', async () => {
      const login = await send('post', '/auth/login')
        .send({ mobile: MOBILE, pin: '1234' })
        .expect(201);
      expect(login.body.requires_email_otp).toBe(true);

      const verified = await send('post', '/auth/verify-email-otp')
        .send({ mobile: MOBILE, otp: lastOtp })
        .expect(201);
      const limited = readCookies(verified);

      // This cookie may only change the PIN.
      await send('get', '/admin/courses').set('Cookie', limited).expect(403);

      const changed = await send('put', '/auth/change-pin')
        .set('Cookie', limited)
        .send({ oldPin: '1234', newPin: '482913' })
        .expect(200);
      cookies = readCookies(changed);
      await asAdmin('get', '/auth/me').expect(200);
    });

    it('accepts a 6 digit PIN', async () => {
      await send('post', '/auth/login')
        .send({ mobile: MOBILE, pin: '482913' })
        .expect(201);
    });

    it('locks after 5 wrong PINs, even when sent together', async () => {
      const results = await Promise.all(
        Array.from({ length: 12 }, () =>
          send('post', '/auth/login').send({ mobile: MOBILE, pin: '0000' }),
        ),
      );
      const codes = results.map((r) => r.status);
      expect(codes.filter((c) => c === 401)).toHaveLength(5);
      expect(codes.filter((c) => c === 403)).toHaveLength(7);
      await send('post', '/auth/login')
        .send({ mobile: MOBILE, pin: '482913' })
        .expect(403);

      await db.query(
        `UPDATE admin_users SET locked_until = NOW() - INTERVAL '1 second'`,
      );
      await send('post', '/auth/login')
        .send({ mobile: MOBILE, pin: '482913' })
        .expect(201);
    });

    it('stops OTP guessing on PIN reset, also with a new OTP', async () => {
      const reset = (otp: string) =>
        send('post', '/auth/reset-pin').send({
          mobile: MOBILE,
          otp,
          newPin: '7777',
        });
      const newOtp = async () => {
        await db.query(
          `UPDATE admin_users SET email_otp_last_sent_at = NOW() - INTERVAL '2 minutes'`,
        );
        await send('post', '/auth/forgot-pin')
          .send({ mobile: MOBILE })
          .expect(201);
      };

      await newOtp();
      for (let i = 0; i < 4; i++) await reset(wrong(lastOtp)).expect(401);
      await newOtp();
      await reset(wrong(lastOtp)).expect(401);
      await reset(lastOtp).expect(403); // right OTP, but locked now

      await db.query(
        `UPDATE admin_users SET email_otp_locked_until = NOW() - INTERVAL '1 second'`,
      );
      await reset(lastOtp).expect(201);

      const login = await send('post', '/auth/login')
        .send({ mobile: MOBILE, pin: '7777' })
        .expect(201);
      cookies = readCookies(login);
    });

    it('limits login requests from one address', async () => {
      const codes: number[] = [];
      for (let i = 0; i < 12; i++) {
        const res = await send('post', '/auth/login', '10.9.9.9').send({
          mobile: '9111111111',
          pin: '0000',
        });
        codes.push(res.status);
      }
      expect(codes.slice(0, 10)).toEqual(Array(10).fill(401));
      expect(codes.slice(10)).toEqual([429, 429]);
    });
  });

  describe('access rules', () => {
    const adminRoutes = [
      'blogs',
      'courses',
      'events',
      'teachings',
      'media',
      'settings',
      'enrolments/requests',
      'products',
      'orders',
      'contact/submissions',
      'dashboard/summary',
      'dashboard/activity',
      'learning/standards',
    ];

    it.each(adminRoutes)('/admin/%s needs a login', async (route) => {
      await send('get', `/admin/${route}`).expect(401);
      await asAdmin('get', `/admin/${route}`).expect(200);
    });

    it('keeps personal details and settings away from editors', async () => {
      await db.query(`UPDATE admin_users SET role = 'EDITOR'`);
      const login = await send('post', '/auth/login').send({
        mobile: MOBILE,
        pin: '7777',
      });
      const editor = readCookies(login);
      const get = (url: string) => send('get', url).set('Cookie', editor);
      await get('/admin/courses').expect(200);
      await get('/admin/contact/submissions').expect(403);
      await get('/admin/enrolments/requests').expect(403);
      await get('/admin/products').expect(200);
      await get('/admin/orders').expect(403);
      await get('/admin/settings').expect(403);
      await db.query(`UPDATE admin_users SET role = 'SUPER_ADMIN'`);
    });

    it('refuses writes from an unknown website', async () => {
      await asAdmin('post', '/admin/courses')
        .set('Origin', 'https://evil.test')
        .send(course)
        .expect(403);
      const ok = await send('get', '/courses').set(
        'Origin',
        'https://site.test',
      );
      expect(ok.headers['access-control-allow-origin']).toBe(
        'https://site.test',
      );
    });
  });

  describe('courses', () => {
    let id = '';

    it('shows a course to visitors only after publishing', async () => {
      const made = await asAdmin('post', '/admin/courses')
        .send({ ...course, price_inr: 499 })
        .expect(201);
      id = made.body.id;
      expect(made.body).toMatchObject({
        slug: 'gita-for-teens',
        price_inr: '499.00',
        status: 'draft',
      });
      await send('get', `/courses/${id}`).expect(404);
      await send('get', '/courses/by-slug/gita-for-teens').expect(404);

      await asAdmin('put', `/admin/courses/${id}`)
        .send({ status: 'published' })
        .expect(200);
      const list = await send('get', '/courses?page=1&limit=120').expect(200);
      expect(list.body).toMatchObject({ total: 1, page: 1, limit: 120 });
      await send('get', '/courses/by-slug/gita-for-teens').expect(200);
    });

    it('gives a second course with the same title its own slug', async () => {
      const made = await asAdmin('post', '/admin/courses')
        .send(course)
        .expect(201);
      expect(made.body.slug).toBe('gita-for-teens-2');
      await asAdmin('put', `/admin/courses/${made.body.id}`)
        .send({ slug: 'gita-for-teens' })
        .expect(409);
    });

    it('rejects bad input', async () => {
      const bad = (body: object) =>
        asAdmin('post', '/admin/courses')
          .send({ ...course, ...body })
          .expect(400);
      await bad({ title: '  ' });
      await bad({ price_inr: '-5' });
      await bad({ cover_image_url: 'javascript:alert(1)' });
      await bad({ is_featured: null });
      await bad({ id: 'x' });
      await asAdmin('put', `/admin/courses/${id}`)
        .send({ title: null })
        .expect(400);
      await send('get', '/courses?limit=5000').expect(400);
      await send('get', '/courses/not-a-uuid').expect(400);
    });

    it('takes an enrolment, once per email', async () => {
      const enrol = (body: object) =>
        send('post', '/enrolments/requests').send({
          name: 'Asha',
          email: 'Asha@Example.com',
          phone: '+91 98765 43210',
          ...body,
        });
      const res = await enrol({ course_slug: 'gita-for-teens' }).expect(201);
      expect(res.body).not.toHaveProperty('admin_notes');
      await enrol({ course_slug: 'gita-for-teens' }).expect(409);
      await enrol({ course_slug: 'gita-for-teens-2' }).expect(404); // draft
      await enrol({}).expect(400);

      await asAdmin('patch', `/admin/enrolments/requests/${res.body.id}`)
        .send({ status: 'confirmed', admin_notes: 'Called' })
        .expect(200);
      const list = await asAdmin(
        'get',
        '/admin/enrolments/requests?status=confirmed',
      );
      expect(list.body.items[0].course.title).toBe(course.title);
    });

    it('can be deleted and restored', async () => {
      await asAdmin('delete', `/admin/courses/${id}`).expect(200);
      await send('get', `/courses/${id}`).expect(404);
      await asAdmin('delete', `/admin/courses/${id}`).expect(404);
      await asAdmin('patch', `/admin/courses/${id}/restore`).expect(200);
      await send('get', `/courses/${id}`).expect(200);
    });
  });

  describe('shop', () => {
    const product = {
      title: 'Bhagavad Gita',
      description: 'Hardcover',
      category: 'Scriptures',
      price_inr: 499.1,
    };
    const buyer = {
      name: 'Asha',
      email: 'Asha@Example.com',
      phone: '+91 98765 43210',
      address: 'Ulhasnagar',
    };
    let book = '';
    let candle = '';
    const order = (
      items: { product_id: string; quantity: number }[],
      expected_total_inr: number,
      body: object = {},
    ) =>
      send('post', '/orders').send({
        ...buyer,
        items,
        expected_total_inr,
        ...body,
      });

    it('shows only published products, with sensible prices', async () => {
      const add = (body: object) =>
        asAdmin('post', '/admin/products').send({ ...product, ...body });
      book = (await add({ status: 'published' }).expect(201)).body.id;
      candle = (
        await add({
          title: 'Candle',
          price_inr: '100',
          old_price_inr: '150',
          status: 'published',
        }).expect(201)
      ).body.id;
      await add({ title: 'Draft' }).expect(201);
      const list = await send('get', '/products?limit=200').expect(200);
      expect(list.body.total).toBe(2);

      await add({ price_inr: '0' }).expect(400);
      await add({ price_inr: '0.00' }).expect(400);
      await add({ old_price_inr: '400' }).expect(400);
      const edit = (body: object) =>
        asAdmin('put', `/admin/products/${candle}`).send(body);
      await edit({ price_inr: '150' }).expect(400);
      await edit({ old_price_inr: null }).expect(200);
    });

    it('takes an order at the price in the database', async () => {
      const items = [
        { product_id: book, quantity: 3 },
        { product_id: candle, quantity: 1 },
      ];
      const res = await order(items, 1597.3).expect(201);
      expect(res.body).toMatchObject({
        order_number: 1001,
        total_inr: '1597.30',
        status: 'pending',
      });
      expect(res.body).not.toHaveProperty('admin_notes');

      const summary = await asAdmin('get', '/admin/dashboard/summary');
      expect(summary.body.orders.pending).toBe(1);

      await order(items, 1).expect(409); // the visitor saw another price
      await order(items, 1597.3, { total_inr: '1' }).expect(400);
    });

    it('refuses bad orders', async () => {
      const one = { product_id: book, quantity: 1 };
      await order([], 0).expect(400);
      await order([{ ...one, quantity: 0 }], 0).expect(400);
      await order([{ ...one, quantity: 21 }], 10481.1).expect(400);
      await order([one, one], 998.2).expect(400);
      await order([one], 499.1, { phone: '' }).expect(400);
      await order([one], 499.1, { address: ' ' }).expect(400);
      const items = [null] as unknown as (typeof one)[];
      await order(items, 0).expect(400);
      await asAdmin('delete', `/admin/products/${candle}`).expect(200);
      await order([{ product_id: candle, quantity: 1 }], 100).expect(409);
    });

    it('keeps old orders as they were and lets the admin update them', async () => {
      await asAdmin('put', `/admin/products/${book}`)
        .send({ title: 'Gita', price_inr: '900' })
        .expect(200);
      await asAdmin('post', '/admin/products').send(product).expect(201);
      const list = await asAdmin('get', '/admin/orders?status=pending');
      expect(list.body.total).toBe(1);
      const saved = list.body.items[0];
      expect(saved.email).toBe('asha@example.com');
      expect(saved.items).toMatchObject([
        { title: 'Bhagavad Gita', price_inr: '499.10', quantity: 3 },
        { title: 'Candle', price_inr: '100.00', quantity: 1 },
      ]);

      const patch = (body: object) =>
        asAdmin('patch', `/admin/orders/${saved.id}`).send(body);
      const updated = await patch({ status: 'shipped', admin_notes: 'Sent' });
      expect(updated.body).toMatchObject({
        status: 'shipped',
        admin_notes: 'Sent',
      });
      expect(updated.body.items).toHaveLength(2);
      await patch({ status: 'lost' }).expect(400);
      await patch({ total_inr: '1' }).expect(400);
    });
  });

  it('events: checks dates and hides drafts', async () => {
    const event = {
      title: 'Janmashtami',
      description: 'Festival',
      event_type: 'festival',
      start_date: '2027-08-25T10:00:00+05:30',
    };
    await asAdmin('post', '/admin/events')
      .send({ ...event, end_date: '2027-08-24T10:00:00+05:30' })
      .expect(400);
    const made = await asAdmin('post', '/admin/events')
      .send({ ...event, status: 'published' })
      .expect(201);
    await asAdmin('put', `/admin/events/${made.body.id}`)
      .send({ end_date: '2027-08-01T10:00:00Z' })
      .expect(400);
    await asAdmin('post', '/admin/events').send(event).expect(201);
    const list = await send('get', '/events').expect(200);
    expect(list.body.total).toBe(1);
    await send('get', '/events/by-slug/janmashtami').expect(200);
  });

  it('teachings: create, publish and read', async () => {
    const made = await asAdmin('post', '/admin/teachings')
      .send({ title: 'कृष्ण कथा', type: 'video', status: 'published' })
      .expect(201);
    expect(made.body.slug).toMatch(/^teaching-/);
    await send('get', `/teachings/${made.body.id}`).expect(200);
    await asAdmin('post', '/admin/teachings')
      .send({ title: 'x', type: 'other' })
      .expect(400);
  });

  it('blogs: cleans HTML, hides future posts and counts views', async () => {
    const post = {
      title: 'First Post',
      content: { html: '<p onclick="x">Hi</p><script>x</script>' },
      category: 'general',
      tags: ['a'],
      excerpt: null,
      cover_image_url: null,
      meta_title: null,
      meta_description: null,
      author_name: 'Admin',
      status: 'published',
      published_at: null,
    };
    const made = await asAdmin('post', '/admin/blogs').send(post).expect(201);
    expect(made.body.content).toEqual({ html: '<p>Hi</p>' });
    expect(made.body.published_at).toBeTruthy();

    await send('get', '/blogs/first-post').expect(200);
    const again = await send('get', '/blogs/first-post').expect(200);
    expect(again.body.view_count).toBe(1);
    expect(again.body.updated_at).toBe(made.body.updated_at);

    await asAdmin('put', `/admin/blogs/${made.body.id}`)
      .send({ published_at: '2099-01-01T00:00:00Z' })
      .expect(200);
    await send('get', '/blogs/first-post').expect(404);
    await asAdmin('post', '/admin/blogs')
      .send({ ...post, content: {} })
      .expect(400);
  });

  it('contact: saves the message and marks it read', async () => {
    const res = await send('post', '/contact/submissions')
      .send({
        name: 'Ravi',
        email: 'ravi@example.com',
        phone: '',
        subject: 'General Inquiry',
        message: 'Namaste',
      })
      .expect(201);
    await asAdmin('patch', `/admin/contact/submissions/${res.body.id}`)
      .send({ is_read: true })
      .expect(200);
    const unread = await asAdmin(
      'get',
      '/admin/contact/submissions?unread_only=true',
    );
    expect(unread.body.total).toBe(0);
  });

  it('settings: only public ones reach visitors', async () => {
    const save = (key: string, body: object) =>
      asAdmin('put', `/admin/settings/${key}`).send(body);
    await save('contact', {
      value: { email: 'a@b.com' },
      is_public: true,
    }).expect(200);
    await save('private_note', { value: { a: 1 } }).expect(200);
    const res = await send('get', '/settings/public').expect(200);
    expect(res.body).toEqual({ contact: { email: 'a@b.com' } });
  });

  it('media: removes photo location, refuses fakes and deletes the file', async () => {
    const photo = await sharp({
      create: { width: 40, height: 30, channels: 3, background: 'orange' },
    })
      .withExif({ IFD3: { GPSLatitudeRef: 'N' } })
      .jpeg()
      .toBuffer();
    expect((await sharp(photo).metadata()).exif).toBeDefined();

    const up = await asAdmin('post', '/admin/media/upload')
      .field('alt_text', 'Class')
      .attach('file', photo, 'class.jpg')
      .expect(201);
    expect(up.body).toMatchObject({
      file_type: 'image',
      mime_type: 'image/webp',
      width: 40,
      height: 30,
    });

    const file = await send('get', up.body.public_url as string)
      .buffer(true)
      .parse((res, done) => {
        const parts: Buffer[] = [];
        res.on('data', (part: Buffer) => parts.push(part));
        res.on('end', () => done(null, Buffer.concat(parts)));
      })
      .expect(200);
    expect((await sharp(file.body as Buffer).metadata()).exif).toBeUndefined();

    await asAdmin('post', '/admin/media/upload')
      .attach('file', Buffer.from('<script>x</script>'), 'photo.jpg')
      .expect(400);
    await asAdmin('post', '/admin/media/upload').expect(400);
    await asAdmin('post', '/admin/media/upload')
      .attach('file', Buffer.alloc(26 * 1024 * 1024), 'big.pdf')
      .expect(413);

    const dir = process.env.UPLOAD_DIR!;
    expect(readdirSync(dir)).toHaveLength(1);
    await asAdmin('delete', `/admin/media/${up.body.id}`).expect(200);
    expect(existsSync(dir) && readdirSync(dir)).toHaveLength(0);
  });

  it('dashboard: totals and activity without secret fields', async () => {
    const summary = await asAdmin('get', '/admin/dashboard/summary');
    expect(summary.body).toMatchObject({
      courses: { total: 2, published: 1 },
      events: { total: 2, published: 1 },
      teachings: { total: 1, published: 1 },
      products: { total: 3, published: 1 },
      orders: { pending: 0 },
      contact: { unread: 0 },
      media: { total: 0 },
    });
    const activity = await asAdmin(
      'get',
      '/admin/dashboard/activity?limit=100',
    );
    expect(activity.body.items[0].admin_user.name).toBe('Test Admin');
    expect(JSON.stringify(activity.body)).not.toMatch(/hash|otp/);
  });

  describe('learning', () => {
    const missing = '00000000-0000-4000-8000-000000000000';
    let standardId = '';
    const ids: Record<string, string> = {};

    const node = (kind: string, body: object) =>
      asAdmin('post', `/admin/learning/nodes/${kind}`).send(body);
    const edit = (kind: string, body: object) =>
      asAdmin('put', `/admin/learning/nodes/${kind}/${ids[kind]}`).send(body);
    const addItem = (body: object) =>
      asAdmin('post', `/admin/learning/lessons/${ids.lessons}/items`).send({
        type: 'reading',
        language: 'en',
        title: 'Read',
        body: '<p>Text</p>',
        ...body,
      });

    beforeAll(async () => {
      const list = await asAdmin('get', '/admin/learning/standards');
      standardId = list.body[0].id;
    });

    it('adds Standard 10 once', async () => {
      const add = (number: number) =>
        asAdmin('post', '/admin/learning/standards').send({ number });
      await add(10).expect(201);
      await add(10).expect(409);
      await add(13).expect(400);
    });

    it('builds subject -> chapter -> lesson', async () => {
      let parent = standardId;
      for (const kind of ['subjects', 'chapters', 'lessons']) {
        const res = await node(kind, {
          parent_id: parent,
          title: { en: `My ${kind}`, hi: 'गीता', mr: '' },
          description: { en: '' },
        }).expect(201);
        expect(res.body.title).toEqual({ en: `My ${kind}`, hi: 'गीता' });
        expect(res.body).toMatchObject({ status: 'draft', description: null });
        parent = ids[kind] = res.body.id;
      }
      const title = { en: 'x' };
      await node('subjects', { parent_id: missing, title }).expect(404);
      await node('chapters', { parent_id: standardId, title }).expect(404);
      await node('other', { parent_id: standardId, title }).expect(400);
      await node('subjects', {
        parent_id: standardId,
        title: { hi: 'गीता' },
      }).expect(400);
      await node('subjects', {
        parent_id: standardId,
        title,
        is_preview: true,
      }).expect(400);
    });

    it('checks and cleans lesson items', async () => {
      const ok = await addItem({
        body: '<p>Hi</p><script>x</script>',
      }).expect(201);
      expect(ok.body.body).toBe('<p>Hi</p>');
      await addItem({ body: '<p>&nbsp;</p>' }).expect(400);
      await addItem({ type: 'video', body: null }).expect(400);
      await addItem({ type: 'video', media_url: 'javascript:x' }).expect(400);
      await addItem({ type: 'quiz' }).expect(400);
      await addItem({
        type: 'video',
        language: 'hi',
        body: null,
        media_url: 'https://youtu.be/abc',
      }).expect(201);
      const update = (body: object) =>
        asAdmin('put', `/admin/learning/items/${ok.body.id}`).send(body);
      await update({ title: 'New' }).expect(200);
      await update({ body: '' }).expect(400);
      await update({ language: 'mr' }).expect(400);
    });

    it('shows visitors only what is published, and only demo lesson content', async () => {
      type Tree = { chapters: { lessons: { id: string }[] }[] }[];
      const outline = async (): Promise<Tree> =>
        (await send('get', '/learning/standards/1').expect(200)).body
          .subjects as Tree;
      const open = () => send('get', `/learning/lessons/${ids.lessons}`);

      await edit('lessons', { status: 'published' }).expect(200);
      await edit('chapters', { status: 'published' }).expect(200);
      expect(await outline()).toEqual([]);
      await open().expect(404); // the subject is still a draft

      await edit('subjects', { status: 'published' }).expect(200);
      const subjects = await outline();
      expect(subjects[0].chapters[0].lessons[0].id).toBe(ids.lessons);
      expect(JSON.stringify(subjects)).not.toMatch(/youtu|<p>/);

      const locked = await open().expect(403);
      expect(JSON.stringify(locked.body)).not.toMatch(/youtu|<p>/);

      await edit('lessons', { is_preview: true }).expect(200);
      const lesson = await open().expect(200);
      expect(lesson.body.items).toHaveLength(2);

      const standard = `/admin/learning/standards/${standardId}`;
      await asAdmin('put', standard).send({ is_active: false }).expect(200);
      await open().expect(404);
      await send('get', '/learning/standards/1').expect(404);
      await asAdmin('put', standard).send({ is_active: true }).expect(200);
    });

    it('changes the order, but not from an outdated list', async () => {
      const second = await node('lessons', {
        parent_id: ids.chapters,
        title: { en: 'Second' },
      }).expect(201);
      const order = (list: string[]) =>
        asAdmin(
          'put',
          `/admin/learning/nodes/lessons/${ids.chapters}/order`,
        ).send({ ids: list });
      await order([second.body.id, ids.lessons]).expect(200);
      await order([ids.lessons]).expect(409);
      await order([ids.lessons, missing]).expect(409);

      const outline = await asAdmin(
        'get',
        `/admin/learning/standards/${standardId}/outline`,
      ).expect(200);
      const lessons = outline.body.subjects[0].chapters[0].lessons as {
        id: string;
        languages: string[];
      }[];
      expect(lessons.map((l) => l.id)).toEqual([second.body.id, ids.lessons]);
      expect(lessons[1].languages).toEqual(['en', 'hi']);

      const items = (
        await asAdmin('get', `/admin/learning/lessons/${ids.lessons}`)
      ).body.items as { id: string; language: string }[];
      const english = items.filter((i) => i.language === 'en').map((i) => i.id);
      const url = `/admin/learning/lessons/${ids.lessons}/items/en/order`;
      await asAdmin('put', url).send({ ids: english }).expect(200);
      await asAdmin('put', url)
        .send({ ids: items.map((i) => i.id) })
        .expect(409);
    });

    it('deletes from the inside out', async () => {
      const remove = (kind: string, id = ids[kind]) =>
        asAdmin('delete', `/admin/learning/nodes/${kind}/${id}`);
      await remove('subjects').expect(409);
      await remove('chapters').expect(409);
      await remove('lessons').expect(200);
      await send('get', `/learning/lessons/${ids.lessons}`).expect(404);
      await asAdmin('get', `/admin/learning/lessons/${ids.lessons}`).expect(
        404,
      );
      await addItem({}).expect(404);
    });
  });

  it('database: has the Standards and lets one parent have two children', async () => {
    const standards = await db.query<{ id: string; number: number }[]>(
      `SELECT id, number FROM standards ORDER BY number`,
    );
    expect(standards.map((s) => s.number)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    ]);
    const [parent] = await db.query<{ id: string }[]>(
      `INSERT INTO guardians (name, mobile) VALUES ('Parent', '+919000000002') RETURNING id`,
    );
    for (const child of ['Asha', 'Ravi']) {
      await db.query(
        `INSERT INTO students (guardian_id, standard_id, full_name, date_of_birth, city, state, learning_mode)
         VALUES ($1, $2, $3, '2018-01-01', 'Ulhasnagar', 'Maharashtra', 'online')`,
        [parent.id, standards[0].id, child],
      );
    }
    await expect(
      db.query(
        `INSERT INTO subjects (standard_id, title) VALUES ($1, '{"hi":"गीता"}')`,
        [standards[0].id],
      ),
    ).rejects.toThrow(/check constraint/);
  });
});
