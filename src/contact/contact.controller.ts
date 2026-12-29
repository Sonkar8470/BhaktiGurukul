import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Req,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import type { Request } from 'express';
import { PersonalDataAdmin } from '../common/decorators/admin-only.decorator';
import { FORM_LIMIT } from '../common/http/rate-limits';
import { ContactService } from './contact.service';
import {
  ContactQueryDto,
  CreateContactDto,
  UpdateContactDto,
} from './dto/contact.dto';

@Controller('contact/submissions')
export class ContactController {
  constructor(private readonly service: ContactService) {}

  @Throttle(FORM_LIMIT)
  @Post()
  submit(@Body() body: CreateContactDto, @Req() request: Request) {
    return this.service.submit(body, request.ip ?? null);
  }
}

@PersonalDataAdmin()
@Controller('admin/contact/submissions')
export class AdminContactController {
  constructor(private readonly service: ContactService) {}

  @Get()
  list(@Query() query: ContactQueryDto) {
    return this.service.list(query);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateContactDto,
  ) {
    return this.service.update(id, body);
  }
}
