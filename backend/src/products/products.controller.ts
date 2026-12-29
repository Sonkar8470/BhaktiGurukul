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
import { ProductsService } from './products.service';
import { CreateProductDto, UpdateProductDto } from './dto/product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly service: ProductsService) {}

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
@Controller('admin/products')
export class AdminProductsController {
  constructor(private readonly service: ProductsService) {}

  @Get()
  list(@Query() query: ContentQueryDto) {
    return this.service.listAdmin(query);
  }

  @Get(':id')
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.getAdmin(id);
  }

  @Post()
  create(@Body() body: CreateProductDto, @CurrentUser() user: { sub: string }) {
    return this.service.create(body, user.sub);
  }

  @Put(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateProductDto,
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
