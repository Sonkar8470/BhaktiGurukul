import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, LessThanOrEqual, Repository } from 'typeorm';
import { ActivityLogService } from '../common/activity/activity-log.service';
import { ContentService } from '../common/content/content.service';
import { ContentStatus } from '../common/enums/content-status.enum';
import { BlogPost } from './entities/blog-post.entity';
import { sanitizeRichHtml } from '../common/utils/sanitize-rich-html';

@Injectable()
export class BlogsService extends ContentService<BlogPost> {
  constructor(
    @InjectRepository(BlogPost) repository: Repository<BlogPost>,
    activity: ActivityLogService,
  ) {
    super(repository, activity, {
      type: 'blog',
      label: 'Blog post',
      order: { published_at: 'DESC', created_at: 'DESC', id: 'ASC' },
    });
  }

  /** A published post with a future date stays hidden until that date. */
  protected publicWhere() {
    return {
      status: ContentStatus.PUBLISHED,
      published_at: LessThanOrEqual(new Date()),
    };
  }

  async read(slug: string) {
    const post = await this.getPublicBySlug(slug);
    // Plain SQL, because TypeORM would also change updated_at.
    await this.repository.query(
      'UPDATE blog_posts SET view_count = view_count + 1 WHERE id = $1',
      [post.id],
    );
    return post;
  }

  override create(data: DeepPartial<BlogPost>, adminId: string) {
    return super.create(
      {
        author_name: 'Bhakti Gurukul',
        ...this.prepare(data),
        author_id: adminId,
        published_at: this.publishDate(data.status, data.published_at),
      },
      adminId,
    );
  }

  override async update(
    id: string,
    data: DeepPartial<BlogPost>,
    adminId: string,
  ) {
    const current = await this.getAdmin(id);
    return super.update(
      id,
      {
        ...this.prepare(data),
        published_at: this.publishDate(
          data.status ?? current.status,
          data.published_at === undefined
            ? current.published_at
            : data.published_at,
        ),
      },
      adminId,
    );
  }

  private prepare(data: DeepPartial<BlogPost>) {
    const html = data.content?.html;
    if (html === undefined) return data;
    return { ...data, content: { html: sanitizeRichHtml(html) } };
  }

  /** Publishing without a date means "now". */
  private publishDate(status: unknown, date: unknown) {
    if (date) return date;
    return (status as ContentStatus) === ContentStatus.PUBLISHED
      ? new Date()
      : null;
  }
}
