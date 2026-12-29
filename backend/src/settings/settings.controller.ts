import { Body, Controller, Get, Param, Put } from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { SuperAdminOnly } from '../common/decorators/admin-only.decorator';
import { SaveSettingDto, SettingKeyDto } from './dto/setting.dto';
import { SettingsService } from './settings.service';

@Controller('settings')
export class SettingsController {
  constructor(private readonly service: SettingsService) {}

  @Get('public')
  getPublic() {
    return this.service.getPublic();
  }
}

@SuperAdminOnly()
@Controller('admin/settings')
export class AdminSettingsController {
  constructor(private readonly service: SettingsService) {}

  @Get()
  list() {
    return this.service.list();
  }

  @Get(':key')
  get(@Param() { key }: SettingKeyDto) {
    return this.service.get(key);
  }

  @Put(':key')
  save(
    @Param() { key }: SettingKeyDto,
    @Body() body: SaveSettingDto,
    @CurrentUser() user: { sub: string },
  ) {
    return this.service.save(key, body, user.sub);
  }
}
