import type { LanguageCode, LessonItemType, NodeKind } from "@/api/index";

export const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "mr", label: "Marathi" },
];

export const NODE_LABEL: Record<NodeKind, string> = {
  subjects: "subject",
  chapters: "chapter",
  lessons: "lesson",
};

export const ITEM_LABEL: Record<LessonItemType, string> = {
  video: "Video",
  reading: "Reading",
  story: "Story",
  image: "Picture",
  activity: "Activity",
  download: "PDF or file",
};

/** These are written in the editor. The others need a link or a file. */
export const isTextItem = (type: LessonItemType) => ["reading", "story", "activity"].includes(type);

/** Returns the ids with one moved up (-1) or down (1), or null at the end of the list. */
export function moveId(list: { id: string }[], id: string, step: -1 | 1): string[] | null {
  const ids = list.map((item) => item.id);
  const from = ids.indexOf(id);
  const to = from + step;
  if (from < 0 || to < 0 || to >= ids.length) return null;
  [ids[from], ids[to]] = [ids[to], ids[from]];
  return ids;
}
