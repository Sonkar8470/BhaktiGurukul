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
import { CreateOrderDto, OrderQueryDto, UpdateOrderDto } from './dto/order.dto';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly service: OrdersService) {}

  @Throttle(FORM_LIMIT)
  @Post()
  create(@Body() body: CreateOrderDto) {
    return this.service.create(body);
  }
}

@PersonalDataAdmin()
@Controller('admin/orders')
export class AdminOrdersController {
  constructor(private readonly service: OrdersService) {}

  @Get()
  list(@Query() query: OrderQueryDto) {
    return this.service.list(query);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateOrderDto,
    @CurrentUser() user: { sub: string },
  ) {
    return this.service.update(id, body, user.sub);
  }
}
