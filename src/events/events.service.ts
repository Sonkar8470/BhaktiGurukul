import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, Repository } from 'typeorm';
import { ActivityLogService } from '../common/activity/activity-log.service';
import { ContentService } from '../common/content/content.service';
import { EventStatus } from '../common/enums/event-status.enum';
import { Event } from './entities/event.entity';

@Injectable()
export class EventsService extends ContentService<Event> {
  constructor(
    @InjectRepository(Event) repository: Repository<Event>,
    activity: ActivityLogService,
  ) {
    super(repository, activity, {
      type: 'event',
      label: 'Event',
      order: { start_date: 'ASC', id: 'ASC' },
    });
  }

  protected publicWhere() {
    return { status: EventStatus.PUBLISHED };
  }

  override create(data: DeepPartial<Event>, adminId: string) {
    this.checkDates(data.start_date, data.end_date);
    return super.create(data, adminId);
  }

  override async update(id: string, data: DeepPartial<Event>, adminId: string) {
    const current = await this.getAdmin(id);
    this.checkDates(
      data.start_date ?? current.start_date,
      data.end_date === undefined ? current.end_date : data.end_date,
    );
    return super.update(id, data, adminId);
  }

  private checkDates(start: unknown, end: unknown) {
    if (end && new Date(end as string) < new Date(start as string)) {
      throw new BadRequestException('end_date cannot be before start_date');
    }
  }
}
