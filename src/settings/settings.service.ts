import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActivityLogService } from '../common/activity/activity-log.service';
import { ActivityAction } from '../common/enums/activity-action.enum';
import { SaveSettingDto } from './dto/setting.dto';
import { SiteSetting } from './entities/site-setting.entity';

@Injectable()
export class SettingsService {
  constructor(
    @InjectRepository(SiteSetting)
    private readonly settings: Repository<SiteSetting>,
    private readonly activity: ActivityLogService,
  ) {}

  async getPublic(): Promise<Record<string, unknown>> {
    const rows = await this.settings.find({ where: { is_public: true } });
    return Object.fromEntries(rows.map((row) => [row.key, row.value]));
  }

  list() {
    return this.settings.find({ order: { key: 'ASC' } });
  }

  async get(key: string) {
    const setting = await this.settings.findOne({ where: { key } });
    if (!setting) throw new NotFoundException('Setting not found');
    return setting;
  }

  /** New settings stay private until is_public is sent as true. */
  async save(key: string, body: SaveSettingDto, adminId: string) {
    const setting =
      (await this.settings.findOne({ where: { key } })) ??
      this.settings.create({ key, is_public: false, description: null });
    setting.value = body.value;
    if (body.description !== undefined) setting.description = body.description;
    if (body.is_public !== undefined) setting.is_public = body.is_public;
    await this.settings.save(setting);
    await this.activity.record({
      adminId,
      action: ActivityAction.UPDATE,
      resourceType: 'setting',
      title: key,
    });
    return this.get(key);
  }
}
