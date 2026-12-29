import { ConflictException, NotFoundException } from '@nestjs/common';
import {
  DeepPartial,
  FindOptionsOrder,
  FindOptionsWhere,
  Repository,
} from 'typeorm';
import { ActivityLogService } from '../activity/activity-log.service';
import { Paginated, PaginationDto } from '../dto/pagination.dto';
import { ActivityAction } from '../enums/activity-action.enum';
import { isUniqueViolation } from '../utils/db-errors';
import { toSlug } from '../utils/slug';

export interface ContentEntity {
  id: string;
  slug: string;
  title: string;
  status: string;
  deleted_at: Date | null;
}

/** Shared list/create/update/delete rules for courses, events, teachings and blogs. */
export abstract class ContentService<T extends ContentEntity> {
  protected constructor(
    protected readonly repository: Repository<T>,
    protected readonly activity: ActivityLogService,
    private readonly options: {
      type: string;
      label: string;
      order: FindOptionsOrder<T>;
    },
  ) {}

  /** What visitors may see. Every public read goes through this. */
  protected abstract publicWhere(): FindOptionsWhere<T>;

  listPublic(query: PaginationDto) {
    return this.paginate(this.publicWhere(), query);
  }

  listAdmin(query: PaginationDto & { status?: string }) {
    const where = query.status ? { status: query.status } : {};
    return this.paginate(where as FindOptionsWhere<T>, query);
  }

  getPublicBySlug(slug: string) {
    return this.findOrFail({ ...this.publicWhere(), slug });
  }

  getPublicById(id: string) {
    return this.findOrFail({ ...this.publicWhere(), id });
  }

  getAdmin(id: string) {
    return this.findOrFail({ id } as FindOptionsWhere<T>);
  }

  async create(data: DeepPartial<T>, adminId: string) {
    const slug = data.slug ?? (await this.freeSlug(data.title as string));
    const saved = await this.save(
      this.repository.create({ ...data, slug } as DeepPartial<T>),
    );
    await this.log(adminId, ActivityAction.CREATE, saved);
    if (saved.status === 'published') {
      await this.log(adminId, ActivityAction.PUBLISH, saved);
    }
    return this.getAdmin(saved.id);
  }

  async update(id: string, data: DeepPartial<T>, adminId: string) {
    const item = await this.getAdmin(id);
    const oldStatus = item.status;
    for (const [key, value] of Object.entries(data)) {
      if (value !== undefined) (item as Record<string, unknown>)[key] = value;
    }
    const saved = await this.save(item);
    await this.log(adminId, this.updateAction(oldStatus, saved.status), saved);
    return this.getAdmin(id);
  }

  async remove(id: string, adminId: string) {
    const item = await this.getAdmin(id);
    await this.repository.softDelete(id);
    await this.log(adminId, ActivityAction.DELETE, item);
    return { id };
  }

  async restore(id: string, adminId: string) {
    const result = await this.repository.restore(id);
    if (!result.affected) this.notFound();
    const item = await this.getAdmin(id);
    await this.log(adminId, ActivityAction.RESTORE, item);
    return item;
  }

  private async paginate(
    where: FindOptionsWhere<T>,
    { page, limit }: PaginationDto,
  ): Promise<Paginated<T>> {
    const [items, total] = await this.repository.findAndCount({
      where,
      order: this.options.order,
      skip: (page - 1) * limit,
      take: limit,
    });
    return { items, total, page, limit };
  }

  private async findOrFail(where: FindOptionsWhere<T>) {
    const item = await this.repository.findOne({ where });
    return item ?? this.notFound();
  }

  private async freeSlug(title: string) {
    const base = toSlug(title, this.options.type);
    for (let n = 1; ; n++) {
      const slug = n === 1 ? base : `${base}-${n}`;
      const taken = await this.repository.exists({
        where: { slug } as FindOptionsWhere<T>,
        withDeleted: true,
      });
      if (!taken) return slug;
    }
  }

  private async save(item: T) {
    try {
      return await this.repository.save(item);
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ConflictException('This slug is already used');
      }
      throw error;
    }
  }

  private updateAction(from: string, to: string) {
    if (from !== to && to === 'published') return ActivityAction.PUBLISH;
    if (from !== to && to === 'archived') return ActivityAction.ARCHIVE;
    return ActivityAction.UPDATE;
  }

  private log(adminId: string, action: ActivityAction, item: ContentEntity) {
    return this.activity.record({
      adminId,
      action,
      resourceType: this.options.type,
      resourceId: item.id,
      title: item.title,
    });
  }

  private notFound(): never {
    throw new NotFoundException(`${this.options.label} not found`);
  }
}
