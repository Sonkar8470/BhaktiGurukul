import { Controller, Get, Query } from '@nestjs/common';
import { ContentAdmin } from '../common/decorators/admin-only.decorator';
import { PaginationDto } from '../common/dto/pagination.dto';
import { DashboardService } from './dashboard.service';

@ContentAdmin()
@Controller('admin/dashboard')
export class DashboardController {
  constructor(private readonly service: DashboardService) {}

  @Get('summary')
  summary() {
    return this.service.summary();
  }

  @Get('activity')
  activity(@Query() query: PaginationDto) {
    return this.service.activity(query);
  }
}
