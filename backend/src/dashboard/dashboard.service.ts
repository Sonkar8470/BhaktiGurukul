import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { BlogPost } from '../blogs/entities/blog-post.entity';
import { PaginationDto } from '../common/dto/pagination.dto';
import { EnrolmentStatus } from '../common/enums/enrolment-status.enum';
import { OrderStatus } from '../common/enums/order-status.enum';
import { ContactSubmission } from '../contact/entities/contact-submission.entity';
import { Course } from '../courses/entities/course.entity';
import { EnrolmentRequest } from '../enrolments/entities/enrolment-request.entity';
import { Event } from '../events/entities/event.entity';
import { MediaFile } from '../media/entities/media-file.entity';
import { Order } from '../orders/entities/order.entity';
import { Product } from '../products/entities/product.entity';
import { Teaching } from '../teachings/entities/teaching.entity';
import { AdminActivityLog } from './entities/admin-activity-log.entity';

type Publishable =
  | typeof BlogPost
  | typeof Course
  | typeof Event
  | typeof Product
  | typeof Teaching;

@Injectable()
export class DashboardService {
  constructor(@InjectDataSource() private readonly db: DataSource) {}

  async summary() {
    const [
      blogs,
      courses,
      events,
      teachings,
      products,
      pendingEnrolments,
      pendingOrders,
      unread,
      media,
    ] = await Promise.all([
      this.counts(BlogPost),
      this.counts(Course),
      this.counts(Event),
      this.counts(Teaching),
      this.counts(Product),
      this.db
        .getRepository(EnrolmentRequest)
        .countBy({ status: EnrolmentStatus.PENDING }),
      this.db.getRepository(Order).countBy({ status: OrderStatus.PENDING }),
      this.db.getRepository(ContactSubmission).countBy({ is_read: false }),
      this.db.getRepository(MediaFile).count(),
    ]);
    return {
      blogs,
      courses,
      events,
      teachings,
      products,
      enrolments: { pending: pendingEnrolments },
      orders: { pending: pendingOrders },
      contact: { unread },
      media: { total: media },
    };
  }

  async activity({ page, limit }: PaginationDto) {
    const [items, total] = await this.db
      .getRepository(AdminActivityLog)
      .createQueryBuilder('log')
      // Only name and email: never load PIN or OTP hashes here.
      .leftJoin('log.admin_user', 'admin')
      .addSelect(['admin.id', 'admin.name', 'admin.email'])
      .orderBy('log.created_at', 'DESC')
      .addOrderBy('log.id', 'ASC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();
    return { items, total, page, limit };
  }

  private async counts(entity: Publishable) {
    const repository = this.db.getRepository<{ status: string }>(entity);
    const [total, published] = await Promise.all([
      repository.count(),
      repository.countBy({ status: 'published' }),
    ]);
    return { total, published };
  }
}
