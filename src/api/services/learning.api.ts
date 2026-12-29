import { coreRequest } from "../request";
import type { ContentStatus } from "../types/models";
import type {
  LanguageCode,
  LessonDetail,
  LessonItemDto,
  LocalizedText,
  NodeKind,
  StandardDto,
  StandardOutline,
} from "../types/learning";

export interface SaveNodePayload {
  title: LocalizedText;
  description: LocalizedText | null;
  status: ContentStatus;
  /** Lessons only. */
  is_preview?: boolean;
}

export type SaveLessonItemPayload = Omit<LessonItemDto, "id">;

const BASE = "/admin/learning";

export const learningAdminApi = {
  standards: () => coreRequest<StandardDto[]>({ method: "GET", url: `${BASE}/standards` }),
  addStandard: (number: number) =>
    coreRequest<StandardDto>({ method: "POST", url: `${BASE}/standards`, data: { number } }),
  updateStandard: (id: string, data: { is_active: boolean }) =>
    coreRequest<StandardDto>({ method: "PUT", url: `${BASE}/standards/${id}`, data }),
  outline: (standardId: string) =>
    coreRequest<StandardOutline>({ method: "GET", url: `${BASE}/standards/${standardId}/outline` }),

  createNode: (kind: NodeKind, parentId: string, data: SaveNodePayload) =>
    coreRequest<{ id: string }>({
      method: "POST",
      url: `${BASE}/nodes/${kind}`,
      data: { ...data, parent_id: parentId },
    }),
  updateNode: (kind: NodeKind, id: string, data: Partial<SaveNodePayload>) =>
    coreRequest<{ id: string }>({ method: "PUT", url: `${BASE}/nodes/${kind}/${id}`, data }),
  removeNode: (kind: NodeKind, id: string) =>
    coreRequest<{ id: string }>({ method: "DELETE", url: `${BASE}/nodes/${kind}/${id}` }),
  orderNodes: (kind: NodeKind, parentId: string, ids: string[]) =>
    coreRequest<{ ids: string[] }>({ method: "PUT", url: `${BASE}/nodes/${kind}/${parentId}/order`, data: { ids } }),

  lesson: (id: string) => coreRequest<LessonDetail>({ method: "GET", url: `${BASE}/lessons/${id}` }),
  createItem: (lessonId: string, data: SaveLessonItemPayload) =>
    coreRequest<LessonItemDto>({ method: "POST", url: `${BASE}/lessons/${lessonId}/items`, data }),
  updateItem: (id: string, data: SaveLessonItemPayload) =>
    coreRequest<LessonItemDto>({ method: "PUT", url: `${BASE}/items/${id}`, data }),
  removeItem: (id: string) => coreRequest<{ id: string }>({ method: "DELETE", url: `${BASE}/items/${id}` }),
  orderItems: (lessonId: string, language: LanguageCode, ids: string[]) =>
    coreRequest<{ ids: string[] }>({
      method: "PUT",
      url: `${BASE}/lessons/${lessonId}/items/${language}/order`,
      data: { ids },
    }),
};
