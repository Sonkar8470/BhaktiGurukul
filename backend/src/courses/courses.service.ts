import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActivityLogService } from '../common/activity/activity-log.service';
import { ContentService } from '../common/content/content.service';
import { ContentStatus } from '../common/enums/content-status.enum';
import { Course } from './entities/course.entity';

@Injectable()
export class CoursesService extends ContentService<Course> {
  constructor(
    @InjectRepository(Course) repository: Repository<Course>,
    activity: ActivityLogService,
  ) {
    super(repository, activity, {
      type: 'course',
      label: 'Course',
      order: { sort_order: 'ASC', created_at: 'DESC', id: 'ASC' },
    });
  }

  protected publicWhere() {
    return { status: ContentStatus.PUBLISHED };
  }
}
