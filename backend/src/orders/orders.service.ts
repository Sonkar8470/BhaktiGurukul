import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActivityLogService } from '../common/activity/activity-log.service';
import { ActivityAction } from '../common/enums/activity-action.enum';
import { ProductsService } from '../products/products.service';
import { CreateOrderDto, OrderQueryDto, UpdateOrderDto } from './dto/order.dto';
import { Order } from './entities/order.entity';

/** Whole paise, so adding amounts never leaves rounding errors. */
const toPaise = (rupees: string | number) => Math.round(Number(rupees) * 100);

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private readonly orders: Repository<Order>,
    private readonly products: ProductsService,
    private readonly activity: ActivityLogService,
  ) {}

  async create(body: CreateOrderDto) {
    const found = await this.products.findPublished(
      body.items.map((item) => item.product_id),
    );
    const byId = new Map(found.map((product) => [product.id, product]));
    // Prices come from the database, never from the browser.
    const items = body.items.map(({ product_id, quantity }) => {
      const product = byId.get(product_id);
      if (!product) {
        throw new ConflictException(
          'A product in your cart is no longer available',
        );
      }
      const { title, price_inr } = product;
      return { product_id, title, price_inr, quantity };
    });
    const total = items.reduce(
      (sum, item) => sum + toPaise(item.price_inr) * item.quantity,
      0,
    );
    if (total !== toPaise(body.expected_total_inr)) {
      throw new ConflictException(
        'A price has changed. Please check your cart again',
      );
    }

    const { id } = await this.orders.save(
      this.orders.create({
        name: body.name,
        email: body.email.toLowerCase(),
        phone: body.phone,
        address: body.address,
        total_inr: (total / 100).toFixed(2),
        items,
      }),
    );
    const { order_number, total_inr, status, created_at } = await this.find(id);
    return { id, order_number, total_inr, status, created_at };
  }

  async list({ page, limit, status }: OrderQueryDto) {
    const [items, total] = await this.orders.findAndCount({
      where: status ? { status } : {},
      relations: { items: true },
      order: { order_number: 'DESC', items: { title: 'ASC', id: 'ASC' } },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { items, total, page, limit };
  }

  async update(id: string, body: UpdateOrderDto, adminId: string) {
    const order = await this.find(id);
    const changes: UpdateOrderDto = {};
    if (body.status !== undefined) changes.status = body.status;
    if (body.admin_notes !== undefined) changes.admin_notes = body.admin_notes;
    if (Object.keys(changes).length) await this.orders.update(id, changes);
    await this.activity.record({
      adminId,
      action: ActivityAction.UPDATE,
      resourceType: 'order',
      resourceId: id,
      title: `Order ${order.order_number}`,
      metadata: { status: body.status ?? order.status },
    });
    return this.find(id);
  }

  private async find(id: string) {
    const order = await this.orders.findOne({
      where: { id },
      relations: { items: true },
      order: { items: { title: 'ASC', id: 'ASC' } },
    });
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }
}
