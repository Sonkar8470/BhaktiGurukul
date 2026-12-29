import { Chapter } from './entities/chapter.entity';
import { Lesson } from './entities/lesson.entity';
import { Subject } from './entities/subject.entity';

export enum NodeKind {
  SUBJECTS = 'subjects',
  CHAPTERS = 'chapters',
  LESSONS = 'lessons',
}

/** Subjects, chapters and lessons are saved in the same way. */
export const NODES = {
  [NodeKind.SUBJECTS]: {
    entity: Subject,
    label: 'subject',
    parentKey: 'standard_id',
    child: { kind: NodeKind.CHAPTERS, key: 'subject_id' },
  },
  [NodeKind.CHAPTERS]: {
    entity: Chapter,
    label: 'chapter',
    parentKey: 'subject_id',
    child: { kind: NodeKind.LESSONS, key: 'chapter_id' },
  },
  [NodeKind.LESSONS]: {
    entity: Lesson,
    label: 'lesson',
    parentKey: 'chapter_id',
    child: null,
  },
} as const;
