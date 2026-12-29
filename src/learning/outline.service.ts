import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource, In } from 'typeorm';
import { ContentStatus } from '../common/enums/content-status.enum';
import { Chapter } from './entities/chapter.entity';
import { LessonItem } from './entities/lesson-item.entity';
import { Lesson } from './entities/lesson.entity';
import { Standard } from './entities/standard.entity';
import { Subject } from './entities/subject.entity';

const ORDER = { sort_order: 'ASC', created_at: 'ASC', id: 'ASC' } as const;

/** Reads for visitors and for the admin panel. */
@Injectable()
export class OutlineService {
  constructor(@InjectDataSource() private readonly db: DataSource) {}

  async publicStandards() {
    const standards = await this.db.getRepository(Standard).find({
      where: { is_active: true },
      order: { number: 'ASC' },
    });
    return standards.map(({ id, number, description }) => ({
      id,
      number,
      description,
    }));
  }

  async publicOutline(number: number) {
    const standard = await this.db
      .getRepository(Standard)
      .findOne({ where: { number, is_active: true } });
    if (!standard) throw new NotFoundException('Standard not found');

    const subjects = await this.tree(standard.id, true);
    const basic = <T extends Subject | Chapter | Lesson>(node: T) => ({
      id: node.id,
      title: node.title,
      description: node.description,
    });
    return {
      id: standard.id,
      number,
      description: standard.description,
      subjects: subjects.map((subject) => ({
        ...basic(subject),
        chapters: subject.chapters.map((chapter) => ({
          ...basic(chapter),
          lessons: chapter.lessons.map((lesson) => ({
            ...basic(lesson),
            is_preview: lesson.is_preview,
          })),
        })),
      })),
    };
  }

  /** Visitors get the content of demo lessons only. */
  async publicLesson(id: string) {
    const lesson = await this.lessonWithParents(id);
    const { chapter } = lesson;
    const { subject } = chapter;
    const isVisible =
      [lesson, chapter, subject].every(
        (node) => node.status === ContentStatus.PUBLISHED && !node.deleted_at,
      ) && subject.standard.is_active;
    if (!isVisible) throw new NotFoundException('Lesson not found');
    if (!lesson.is_preview) {
      throw new ForbiddenException('Please log in to open this lesson');
    }
    const items = await this.items(id);
    return {
      id,
      title: lesson.title,
      description: lesson.description,
      standard: subject.standard.number,
      subject: subject.title,
      chapter: chapter.title,
      items: items.map(({ id, type, language, title, body, media_url }) => ({
        id,
        type,
        language,
        title,
        body,
        media_url,
      })),
    };
  }

  adminStandards() {
    return this.db.getRepository(Standard).find({ order: { number: 'ASC' } });
  }

  async adminOutline(standardId: string) {
    const standard = await this.db
      .getRepository(Standard)
      .findOne({ where: { id: standardId } });
    if (!standard) throw new NotFoundException('Standard not found');
    return { ...standard, subjects: await this.tree(standardId, false) };
  }

  async adminLesson(id: string) {
    const lesson = await this.lessonWithParents(id);
    return { ...lesson, items: await this.items(id) };
  }

  private async lessonWithParents(id: string) {
    const lesson = await this.db.getRepository(Lesson).findOne({
      where: { id },
      relations: { chapter: { subject: { standard: true } } },
    });
    // A deleted parent is not loaded, so the lesson is gone as well.
    if (!lesson?.chapter?.subject) {
      throw new NotFoundException('Lesson not found');
    }
    return lesson;
  }

  private items(lessonId: string) {
    return this.db.getRepository(LessonItem).find({
      where: { lesson_id: lessonId },
      order: { language: 'ASC', ...ORDER },
    });
  }

  private async tree(standardId: string, publishedOnly: boolean) {
    const status = publishedOnly
      ? { status: ContentStatus.PUBLISHED }
      : undefined;
    const subjects = await this.db.getRepository(Subject).find({
      where: { standard_id: standardId, ...status },
      order: ORDER,
    });
    const chapters = await this.db.getRepository(Chapter).find({
      where: { subject_id: In(subjects.map((s) => s.id)), ...status },
      order: ORDER,
    });
    const lessons = await this.db.getRepository(Lesson).find({
      where: { chapter_id: In(chapters.map((c) => c.id)), ...status },
      order: ORDER,
    });
    const languages = await this.languages(lessons.map((l) => l.id));

    return subjects.map((subject) => ({
      ...subject,
      chapters: chapters
        .filter((chapter) => chapter.subject_id === subject.id)
        .map((chapter) => ({
          ...chapter,
          lessons: lessons
            .filter((lesson) => lesson.chapter_id === chapter.id)
            .map((lesson) => ({
              ...lesson,
              languages: languages.get(lesson.id) ?? [],
            })),
        })),
    }));
  }

  /** Which languages already have content, for each lesson. */
  private async languages(lessonIds: string[]) {
    const found = new Map<string, string[]>();
    if (!lessonIds.length) return found;
    const rows = await this.db
      .getRepository(LessonItem)
      .createQueryBuilder('item')
      .select('item.lesson_id', 'lesson_id')
      .addSelect('item.language', 'language')
      .where('item.lesson_id IN (:...lessonIds)', { lessonIds })
      .groupBy('item.lesson_id')
      .addGroupBy('item.language')
      .orderBy('item.language')
      .getRawMany<{ lesson_id: string; language: string }>();
    for (const { lesson_id, language } of rows) {
      found.set(lesson_id, [...(found.get(lesson_id) ?? []), language]);
    }
    return found;
  }
}
