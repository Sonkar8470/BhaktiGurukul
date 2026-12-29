import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, In, Repository } from 'typeorm';
import { ActivityLogService } from '../common/activity/activity-log.service';
import { ContentService } from '../common/content/content.service';
import { ContentStatus } from '../common/enums/content-status.enum';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService extends ContentService<Product> {
  constructor(
    @InjectRepository(Product) repository: Repository<Product>,
    activity: ActivityLogService,
  ) {
    super(repository, activity, {
      type: 'product',
      label: 'Product',
      order: { sort_order: 'ASC', created_at: 'DESC', id: 'ASC' },
    });
  }

  protected publicWhere() {
    return { status: ContentStatus.PUBLISHED };
  }

  /** Only the products a visitor may buy now. Others are left out. */
  findPublished(ids: string[]) {
    return this.repository.findBy({ ...this.publicWhere(), id: In(ids) });
  }

  async create(data: DeepPartial<Product>, adminId: string) {
    this.checkOldPrice(data.price_inr, data.old_price_inr);
    return super.create(data, adminId);
  }

  async update(id: string, data: DeepPartial<Product>, adminId: string) {
    const item = await this.getAdmin(id);
    this.checkOldPrice(
      data.price_inr ?? item.price_inr,
      data.old_price_inr === undefined
        ? item.old_price_inr
        : data.old_price_inr,
    );
    return super.update(id, data, adminId);
  }

  private checkOldPrice(price?: string, oldPrice?: string | null) {
    if (oldPrice && Number(oldPrice) <= Number(price)) {
      throw new BadRequestException(
        'old_price_inr must be higher than price_inr',
      );
    }
  }
}
