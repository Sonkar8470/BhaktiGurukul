import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActivityLogService } from '../common/activity/activity-log.service';
import { ContentService } from '../common/content/content.service';
import { ContentStatus } from '../common/enums/content-status.enum';
import { Teaching } from './entities/teaching.entity';

@Injectable()
export class TeachingsService extends ContentService<Teaching> {
  constructor(
    @InjectRepository(Teaching) repository: Repository<Teaching>,
    activity: ActivityLogService,
  ) {
    super(repository, activity, {
      type: 'teaching',
      label: 'Teaching',
      order: { sort_order: 'ASC', created_at: 'DESC', id: 'ASC' },
    });
  }

  protected publicWhere() {
    return { status: ContentStatus.PUBLISHED };
  }
}
