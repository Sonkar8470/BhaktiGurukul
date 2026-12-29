import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActivityLogService } from '../common/activity/activity-log.service';
import { ActivityAction } from '../common/enums/activity-action.enum';
import { isUniqueViolation } from '../common/utils/db-errors';
import { CoursesService } from '../courses/courses.service';
import {
  CreateEnrolmentDto,
  EnrolmentQueryDto,
  UpdateEnrolmentDto,
} from './dto/enrolment.dto';
import { EnrolmentRequest } from './entities/enrolment-request.entity';

@Injectable()
export class EnrolmentsService {
  constructor(
    @InjectRepository(EnrolmentRequest)
    private readonly requests: Repository<EnrolmentRequest>,
    private readonly courses: CoursesService,
    private readonly activity: ActivityLogService,
  ) {}

  async create(body: CreateEnrolmentDto) {
    if (!body.course_id && !body.course_slug) {
      throw new BadRequestException('course_id or course_slug is required');
    }
    // Only published courses can be joined.
    const course = body.course_id
      ? await this.courses.getPublicById(body.course_id)
      : await this.courses.getPublicBySlug(body.course_slug!);

    try {
      const saved = await this.requests.save(
        this.requests.create({
          course_id: course.id,
          name: body.name,
          email: body.email.toLowerCase(),
          phone: body.phone || null,
        }),
      );
      const { id, course_id, name, email, phone, status, created_at } = saved;
      return { id, course_id, name, email, phone, status, created_at };
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ConflictException(
          'A request with this email already exists for this course',
        );
      }
      throw error;
    }
  }

  async list({ page, limit, status }: EnrolmentQueryDto) {
    const [items, total] = await this.requests.findAndCount({
      where: status ? { status } : {},
      relations: { course: true },
      withDeleted: true, // keep the course name when the course was deleted later
      order: { created_at: 'DESC', id: 'ASC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { items, total, page, limit };
  }

  async update(id: string, body: UpdateEnrolmentDto, adminId: string) {
    const item = await this.find(id);
    if (body.status !== undefined) item.status = body.status;
    if (body.admin_notes !== undefined) item.admin_notes = body.admin_notes;
    await this.requests.save(item);
    await this.activity.record({
      adminId,
      action: ActivityAction.UPDATE,
      resourceType: 'enrolment',
      resourceId: id,
      title: item.course?.title,
      metadata: { status: item.status },
    });
    return this.find(id);
  }

  private async find(id: string) {
    const item = await this.requests.findOne({
      where: { id },
      relations: { course: true },
      withDeleted: true,
    });
    if (!item) throw new NotFoundException('Enrolment request not found');
    return item;
  }
}
