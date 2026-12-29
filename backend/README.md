# Bhakti Gurukul API

NestJS + PostgreSQL backend. The website is in [`frontend`](../frontend). Run every command below inside the `backend` folder.

## Run it locally

1. Create an empty PostgreSQL database called `bhaktigurukul`.
2. Copy `.env.example` to `.env` and fill in the database details, `JWT_SECRET` and `SETUP_KEY`.
3. Install, create the tables and start:

```bash
npm install
npm run migration:run
npm run start:dev
```

4. Create the first admin (only works once):

```bash
curl -X POST http://localhost:3000/admin/users/super_admin \
  -H "Content-Type: application/json" \
  -H "x-setup-key: YOUR_SETUP_KEY" \
  -d '{"name":"Your Name","email":"you@example.com","mobile":"9000000000","pin":"1234"}'
```

5. Remove `SETUP_KEY`, then log in at `/admin` on the website. The first login asks for an email OTP and a new PIN.

## Putting it online

- Set the values from `.env.example` in the host's environment settings, with `NODE_ENV=production` and `DB_SSL=true`.
- Run `npm run migration:run` against the new database before the first start.
- Set `UPLOAD_DIR` to a permanent disk. On a host with temporary storage, uploads disappear on every deploy.
- Turn on daily database backups.
- Uploaded files are public to anyone with the link. Do not upload login-only lessons there.

## API

| Area | Public | Admin (login needed) |
| --- | --- | --- |
| Courses | `GET /courses`, `/courses/:id`, `/courses/by-slug/:slug` | `/admin/courses` |
| Events | `GET /events`, `/events/:id`, `/events/by-slug/:slug` | `/admin/events` |
| Teachings | `GET /teachings`, `/teachings/:id`, `/teachings/by-slug/:slug` | `/admin/teachings` |
| Blogs | `GET /blogs`, `/blogs/:slug` | `/admin/blogs` |
| Enrolments | `POST /enrolments/requests` | `/admin/enrolments/requests` |
| Products | `GET /products`, `/products/:id`, `/products/by-slug/:slug` | `/admin/products` |
| Orders | `POST /orders` | `/admin/orders` |
| Contact | `POST /contact/submissions` | `/admin/contact/submissions` |
| Settings | `GET /settings/public` | `/admin/settings` (super admin) |
| Media | files under `/uploads` | `/admin/media` |
| Lessons | `GET /learning/standards`, `/learning/standards/:number`, `/learning/lessons/:id` (demo lessons only) | `/admin/learning/...` |
| Dashboard | - | `/admin/dashboard/summary`, `/admin/dashboard/activity` |

Editors can manage content. Only admins can see enrolments, orders and contact messages.

Lessons follow Standard -> Subject -> Chapter -> Lesson -> items. Visitors see the list of published lessons, but only demo lessons (`is_preview`) can be opened.

The tables for parents, students and consent exist, but have no API yet.

## Tests

```bash
npm test            # no database needed
npm run test:e2e    # needs an empty database called bhaktigurukul_test
```

The e2e tests delete everything in their database, so they refuse any name that does not end in `_test`.
Set `TEST_DATABASE_HOST`, `_PORT`, `_USER`, `_PASSWORD` if yours differ from `postgres@127.0.0.1:5432`.
