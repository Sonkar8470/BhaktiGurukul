import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { PersonalDataAdmin } from '../common/decorators/admin-only.decorator';
import { FORM_LIMIT } from '../common/http/rate-limits';
import {
  CreateEnrolmentDto,
  EnrolmentQueryDto,
  UpdateEnrolmentDto,
} from './dto/enrolment.dto';
import { EnrolmentsService } from './enrolments.service';

@Controller('enrolments/requests')
export class EnrolmentsController {
  constructor(private readonly service: EnrolmentsService) {}

  @Throttle(FORM_LIMIT)
  @Post()
  create(@Body() body: CreateEnrolmentDto) {
    return this.service.create(body);
  }
}

@PersonalDataAdmin()
@Controller('admin/enrolments/requests')
export class AdminEnrolmentsController {
  constructor(private readonly service: EnrolmentsService) {}

  @Get()
  list(@Query() query: EnrolmentQueryDto) {
    return this.service.list(query);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateEnrolmentDto,
    @CurrentUser() user: { sub: string },
  ) {
    return this.service.update(id, body, user.sub);
  }
}
