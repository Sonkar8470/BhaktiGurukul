import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AdminActivityLog } from '../../dashboard/entities/admin-activity-log.entity';
import { ActivityAction } from '../enums/activity-action.enum';

@Injectable()
export class ActivityLogService {
  private readonly logger = new Logger(ActivityLogService.name);

  constructor(
    @InjectRepository(AdminActivityLog)
    private readonly logs: Repository<AdminActivityLog>,
  ) {}

  async record(entry: {
    adminId: string;
    action: ActivityAction;
    resourceType: string;
    resourceId?: string | null;
    title?: string | null;
    metadata?: Record<string, unknown>;
  }) {
    try {
      await this.logs.insert({
        admin_user_id: entry.adminId,
        action: entry.action,
        resource_type: entry.resourceType,
        resource_id: entry.resourceId ?? null,
        resource_title: entry.title?.slice(0, 500) ?? null,
        metadata: (entry.metadata ?? {}) as object,
      });
    } catch (error) {
      // The change itself is already saved, so report the gap instead of failing.
      this.logger.error('Could not write the activity log', error);
    }
  }
}
