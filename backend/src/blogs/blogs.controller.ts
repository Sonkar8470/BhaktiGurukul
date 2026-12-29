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
import { BlogsService } from './blogs.service';
import { CreateBlogDto, UpdateBlogDto } from './dto/blog.dto';

@Controller('blogs')
export class BlogsController {
  constructor(private readonly service: BlogsService) {}

  @Get()
  list(@Query() query: PaginationDto) {
    return this.service.listPublic(query);
  }

  @Get(':slug')
  getBySlug(@Param('slug') slug: string) {
    return this.service.read(slug);
  }
}

@ContentAdmin()
@Controller('admin/blogs')
export class AdminBlogsController {
  constructor(private readonly service: BlogsService) {}

  @Get()
  list(@Query() query: ContentQueryDto) {
    return this.service.listAdmin(query);
  }

  @Get(':id')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.getAdmin(id);
  }

  @Post()
  create(@Body() body: CreateBlogDto, @CurrentUser() user: { sub: string }) {
    return this.service.create(body, user.sub);
  }

  @Put(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateBlogDto,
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
