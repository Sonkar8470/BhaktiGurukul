import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { ContentAdmin } from '../common/decorators/admin-only.decorator';
import { ContentQueryDto, PaginationDto } from '../common/dto/pagination.dto';
import { TeachingsService } from './teachings.service';
import { CreateTeachingDto, UpdateTeachingDto } from './dto/teaching.dto';

@Controller('teachings')
export class TeachingsController {
  constructor(private readonly service: TeachingsService) {}

  @Get()
  list(@Query() query: PaginationDto) {
    return this.service.listPublic(query);
  }

  @Get('by-slug/:slug')
  getBySlug(@Param('slug') slug: string) {
    return this.service.getPublicBySlug(slug);
  }

  @Get(':id')
  getById(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.getPublicById(id);
  }
}

@ContentAdmin()
@Controller('admin/teachings')
export class AdminTeachingsController {
  constructor(private readonly service: TeachingsService) {}

  @Get()
  list(@Query() query: ContentQueryDto) {
    return this.service.listAdmin(query);
  }

  @Get(':id')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.getAdmin(id);
  }

  @Post()
  create(
    @Body() body: CreateTeachingDto,
    @CurrentUser() user: { sub: string },
  ) {
    return this.service.create(body, user.sub);
  }

  @Put(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateTeachingDto,
    @CurrentUser() user: { sub: string },
  ) {
    return this.service.update(id, body, user.sub);
  }

  @Delete(':id')
  remove(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: { sub: string },
  ) {
    return this.service.remove(id, user.sub);
  }

  @Patch(':id/restore')
  restore(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: { sub: string },
  ) {
    return this.service.restore(id, user.sub);
  }
}
