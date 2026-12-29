import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import {
  DataSource,
  DeepPartial,
  EntityTarget,
  FindOptionsWhere,
  ObjectLiteral,
  Repository,
} from 'typeorm';
import { ActivityLogService } from '../common/activity/activity-log.service';
import { ActivityAction } from '../common/enums/activity-action.enum';
import { ContentStatus } from '../common/enums/content-status.enum';
import { LessonItemType } from '../common/enums/lesson-item-type.enum';
import { isUniqueViolation } from '../common/utils/db-errors';
import { sanitizeRichHtml } from '../common/utils/sanitize-rich-html';
import {
  CreateLessonItemDto,
  CreateNodeDto,
  CreateStandardDto,
  UpdateLessonItemDto,
  UpdateNodeDto,
  UpdateStandardDto,
} from './dto/learning.dto';
import { Chapter } from './entities/chapter.entity';
import { LessonItem } from './entities/lesson-item.entity';
import { Lesson } from './entities/lesson.entity';
import type { LocalizedText } from './entities/localized-text';
import { Standard } from './entities/standard.entity';
import { Subject } from './entities/subject.entity';
import { NodeKind, NODES } from './node-kind';

type LearningNode = Subject | Chapter | Lesson;

const NEEDS_TEXT = [
  LessonItemType.READING,
  LessonItemType.STORY,
  LessonItemType.ACTIVITY,
];

/** Changes made from the admin panel. */
@Injectable()
export class LearningService {
  constructor(
    @InjectDataSource() private readonly db: DataSource,
    private readonly activity: ActivityLogService,
  ) {}

  // ---------- Standards

  async createStandard({ number }: CreateStandardDto, adminId: string) {
    const standards = this.db.getRepository(Standard);
    try {
      const saved = await standards.save(standards.create({ number }));
      await this.log(adminId, ActivityAction.CREATE, 'standard', saved);
      return standards.findOneByOrFail({ id: saved.id });
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ConflictException(`Standard ${number} already exists`);
      }
      throw error;
    }
  }

  async updateStandard(id: string, body: UpdateStandardDto, adminId: string) {
    const standards = this.db.getRepository(Standard);
    const standard = await standards.findOneBy({ id });
    if (!standard) throw new NotFoundException('Standard not found');
    if (body.is_active !== undefined) standard.is_active = body.is_active;
    if (body.description !== undefined) {
      standard.description = cleanText(body.description);
    }
    await standards.save(standard);
    await this.log(adminId, ActivityAction.UPDATE, 'standard', standard);
    return standard;
  }

  // ---------- Subjects, chapters and lessons

  async createNode(kind: NodeKind, body: CreateNodeDto, adminId: string) {
    this.checkPreview(kind, body);
    const { parentKey, label } = NODES[kind];
    await this.checkParent(kind, body.parent_id);
    const repository = this.nodes(kind);
    const saved = await repository.save(
      repository.create({
        [parentKey]: body.parent_id,
        title: cleanText(body.title) as LocalizedText,
        description: cleanText(body.description),
        status: body.status ?? ContentStatus.DRAFT,
        ...(body.is_preview !== undefined && { is_preview: body.is_preview }),
        sort_order: await this.nextOrder(repository, {
          [parentKey]: body.parent_id,
        }),
      } as DeepPartial<LearningNode>),
    );
    await this.log(adminId, ActivityAction.CREATE, label, saved);
    return this.findNode(kind, saved.id);
  }

  async updateNode(
    kind: NodeKind,
    id: string,
    body: UpdateNodeDto,
    adminId: string,
  ) {
    this.checkPreview(kind, body);
    const node = await this.findNode(kind, id);
    const wasPublished = node.status === ContentStatus.PUBLISHED;
    if (body.title !== undefined) {
      node.title = cleanText(body.title) as LocalizedText;
    }
    if (body.description !== undefined) {
      node.description = cleanText(body.description);
    }
    if (body.status !== undefined) node.status = body.status;
    if (body.is_preview !== undefined) {
      (node as Lesson).is_preview = body.is_preview;
    }
    await this.nodes(kind).save(node);
    const isPublishedNow =
      !wasPublished && node.status === ContentStatus.PUBLISHED;
    await this.log(
      adminId,
      isPublishedNow ? ActivityAction.PUBLISH : ActivityAction.UPDATE,
      NODES[kind].label,
      node,
    );
    return this.findNode(kind, id);
  }

  /** Only empty subjects and chapters, so one click cannot remove a whole year. */
  async removeNode(kind: NodeKind, id: string, adminId: string) {
    const node = await this.findNode(kind, id);
    const { child, label } = NODES[kind];
    if (child && (await this.nodes(child.kind).existsBy({ [child.key]: id }))) {
      throw new ConflictException(
        `Delete the ${child.kind} inside this ${label} first`,
      );
    }
    await this.nodes(kind).softDelete(id);
    await this.log(adminId, ActivityAction.DELETE, label, node);
    return { id };
  }

  async orderNodes(kind: NodeKind, parentId: string, ids: string[]) {
    const { entity, parentKey } = NODES[kind];
    await this.saveOrder(entity, { [parentKey]: parentId }, ids);
    return { ids };
  }

  // ---------- Lesson items

  async createItem(
    lessonId: string,
    body: CreateLessonItemDto,
    adminId: string,
  ) {
    const lesson = await this.findNode(NodeKind.LESSONS, lessonId);
    const items = this.db.getRepository(LessonItem);
    const item = items.create({
      ...body,
      body: cleanHtml(body.body),
      media_url: body.media_url ?? null,
      lesson_id: lessonId,
      sort_order: await this.nextOrder(items, {
        lesson_id: lessonId,
        language: body.language,
      }),
    });
    checkItem(item);
    const saved = await items.save(item);
    await this.log(adminId, ActivityAction.UPDATE, 'lesson', lesson);
    return items.findOneByOrFail({ id: saved.id });
  }

  async updateItem(id: string, body: UpdateLessonItemDto, adminId: string) {
    const items = this.db.getRepository(LessonItem);
    const item = await this.findItem(id);
    if (body.language !== undefined && body.language !== item.language) {
      throw new BadRequestException('The language of an item cannot change');
    }
    if (body.type !== undefined) item.type = body.type;
    if (body.title !== undefined) item.title = body.title;
    if (body.body !== undefined) item.body = cleanHtml(body.body);
    if (body.media_url !== undefined) item.media_url = body.media_url;
    checkItem(item);
    await items.save(item);
    await this.log(adminId, ActivityAction.UPDATE, 'lesson', item.lesson);
    return items.findOneByOrFail({ id });
  }

  async removeItem(id: string, adminId: string) {
    const item = await this.findItem(id);
    await this.db.getRepository(LessonItem).delete(id);
    await this.log(adminId, ActivityAction.UPDATE, 'lesson', item.lesson);
    return { id };
  }

  async orderItems(lessonId: string, language: string, ids: string[]) {
    await this.saveOrder(LessonItem, { lesson_id: lessonId, language }, ids);
    return { ids };
  }

  // ---------- Helpers

  private nodes(kind: NodeKind) {
    return this.db.getRepository<LearningNode>(NODES[kind].entity);
  }

  private async findNode(kind: NodeKind, id: string) {
    const node = await this.nodes(kind).findOneBy({ id });
    if (!node) throw new NotFoundException(`This ${NODES[kind].label} is gone`);
    return node;
  }

  private async findItem(id: string) {
    const item = await this.db
      .getRepository(LessonItem)
      .findOne({ where: { id }, relations: { lesson: true } });
    if (!item?.lesson) throw new NotFoundException('Lesson item not found');
    return item;
  }

  private async checkParent(kind: NodeKind, parentId: string) {
    const parent =
      kind === NodeKind.SUBJECTS
        ? Standard
        : kind === NodeKind.CHAPTERS
          ? Subject
          : Chapter;
    const exists = await this.db
      .getRepository<ObjectLiteral>(parent)
      .existsBy({ id: parentId });
    if (!exists) throw new NotFoundException('The parent was not found');
  }

  private checkPreview(kind: NodeKind, body: { is_preview?: boolean }) {
    if (kind !== NodeKind.LESSONS && body.is_preview !== undefined) {
      throw new BadRequestException('Only lessons can be a free preview');
    }
  }

  private async nextOrder<T extends ObjectLiteral>(
    repository: Repository<T>,
    where: ObjectLiteral,
  ) {
    const last = await repository.maximum(
      'sort_order' as never,
      where as FindOptionsWhere<T>,
    );
    return (last ?? -1) + 1;
  }

  /** The list must be complete, so an old browser tab cannot mix up the order. */
  private async saveOrder(
    entity: EntityTarget<ObjectLiteral>,
    where: ObjectLiteral,
    ids: string[],
  ) {
    await this.db.transaction(async (manager) => {
      const rows = await manager.find(entity, { where, select: { id: true } });
      const current = new Set(rows.map((row) => row.id as string));
      if (current.size !== ids.length || ids.some((id) => !current.has(id))) {
        throw new ConflictException(
          'The list has changed. Please refresh and try again',
        );
      }
      for (const [index, id] of ids.entries()) {
        await manager.update(entity, id, { sort_order: index });
      }
    });
  }

  private log(
    adminId: string,
    action: ActivityAction,
    resourceType: string,
    item: Standard | LearningNode,
  ) {
    return this.activity.record({
      adminId,
      action,
      resourceType,
      resourceId: item.id,
      title: 'title' in item ? item.title.en : `Standard ${item.number}`,
    });
  }
}

/** Drops empty languages. Returns null when nothing is left. */
function cleanText(
  text:
    | { en?: string | null; hi?: string | null; mr?: string | null }
    | null
    | undefined,
) {
  const entries = Object.entries(text ?? {}).filter(([, value]) => value);
  return entries.length
    ? (Object.fromEntries(entries) as Partial<LocalizedText>)
    : null;
}

function cleanHtml(html: string | null | undefined) {
  const clean = html ? sanitizeRichHtml(html).trim() : '';
  const hasContent =
    /<(img|iframe)\b/.test(clean) ||
    clean.replace(/<[^>]*>|&nbsp;|\s/g, '') !== '';
  return hasContent ? clean : null;
}

function checkItem(item: LessonItem) {
  if (NEEDS_TEXT.includes(item.type)) {
    if (!item.body) throw new BadRequestException('Please write the text');
  } else if (!item.media_url) {
    throw new BadRequestException('Please add a link or upload a file');
  }
}
