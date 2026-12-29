import type { ContentStatus } from "./models";

export type LanguageCode = "en" | "hi" | "mr";
export type LocalizedText = Partial<Record<LanguageCode, string>>;
export type NodeKind = "subjects" | "chapters" | "lessons";
export type LessonItemType = "video" | "reading" | "story" | "image" | "activity" | "download";

export interface StandardDto {
  id: string;
  number: number;
  description: LocalizedText | null;
  is_active: boolean;
}

export interface LearningNodeDto {
  id: string;
  title: LocalizedText;
  description: LocalizedText | null;
  status: ContentStatus;
  sort_order: number;
}

export interface LessonDto extends LearningNodeDto {
  is_preview: boolean;
}

export interface OutlineLesson extends LessonDto {
  /** Languages that already have content. */
  languages: LanguageCode[];
}

export interface OutlineChapter extends LearningNodeDto {
  lessons: OutlineLesson[];
}

export interface OutlineSubject extends LearningNodeDto {
  chapters: OutlineChapter[];
}

export interface StandardOutline extends StandardDto {
  subjects: OutlineSubject[];
}

export interface LessonItemDto {
  id: string;
  type: LessonItemType;
  language: LanguageCode;
  title: string;
  body: string | null;
  media_url: string | null;
}

export interface LessonDetail extends LessonDto {
  chapter: LearningNodeDto & { subject: LearningNodeDto & { standard: StandardDto } };
  items: LessonItemDto[];
}
