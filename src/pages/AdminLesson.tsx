import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ExternalLink, Pencil, Plus } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { learningAdminApi } from "@/api/index";
import type { LanguageCode, LessonItemDto } from "@/api/index";
import AdminLayout from "@/components/admin/AdminLayout";
import LessonItemDialog from "@/components/admin/learning/LessonItemDialog";
import NodeDialog from "@/components/admin/learning/NodeDialog";
import RowActions from "@/components/admin/learning/RowActions";
import StatusBadge from "@/components/admin/learning/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLearningAction } from "@/hooks/useLearningAction";
import { ITEM_LABEL, LANGUAGES, moveId } from "@/lib/learning";
import { resolveAssetUrl } from "@/lib/resolveAssetUrl";

const AdminLesson = () => {
  const { id = "" } = useParams<{ id: string }>();
  const [language, setLanguage] = useState<LanguageCode>("en");
  /** undefined = form closed, null = new item */
  const [editing, setEditing] = useState<LessonItemDto | null>();
  const [isEditingLesson, setIsEditingLesson] = useState(false);
  const { run, isBusy } = useLearningAction();

  const { data: lesson, isPending, error, refetch } = useQuery({
    queryKey: ["admin", "learning", "lesson", id],
    queryFn: () => learningAdminApi.lesson(id),
  });

  if (!lesson) {
    return (
      <AdminLayout>
        <main className="p-6 py-16 text-center space-y-3 font-body text-sm text-muted-foreground">
          {isPending ? (
            <p>Loading…</p>
          ) : (
            <>
              <p>{(error as { message?: string } | null)?.message ?? "Could not load this lesson."}</p>
              <div className="flex justify-center gap-2">
                <Button variant="outline" size="sm" onClick={() => refetch()}>
                  Try again
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link to="/admin/learning">All lessons</Link>
                </Button>
              </div>
            </>
          )}
        </main>
      </AdminLayout>
    );
  }

  const { chapter } = lesson;
  const { subject } = chapter;
  const items = lesson.items.filter((item) => item.language === language);
  const isHidden =
    lesson.status === "published" &&
    (chapter.status !== "published" || subject.status !== "published" || !subject.standard.is_active);

  return (
    <AdminLayout>
      <main className="p-4 sm:p-6 space-y-5 max-w-4xl">
        <Link
          to={`/admin/learning?standard=${subject.standard.number}`}
          className="inline-flex items-center gap-1.5 text-sm font-body text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" /> Standard {subject.standard.number} · {subject.title.en} ·{" "}
          {chapter.title.en}
        </Link>

        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <h1 className="text-2xl font-heading font-bold text-foreground break-words">{lesson.title.en}</h1>
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={lesson.status} />
              {lesson.is_preview && (
                <Badge variant="outline" className="text-[10px] font-body">
                  Demo
                </Badge>
              )}
              {[lesson.title.hi, lesson.title.mr].filter(Boolean).map((title, i) => (
                <span key={i} className="text-sm font-body text-muted-foreground">
                  {title}
                </span>
              ))}
            </div>
          </div>
          <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setIsEditingLesson(true)}>
            <Pencil className="w-4 h-4" /> Title and status
          </Button>
        </div>

        {isHidden && (
          <p className="rounded-lg bg-muted px-4 py-3 text-sm font-body">
            Visitors cannot see this lesson yet. Publish its subject and chapter, and show Standard{" "}
            {subject.standard.number} on the website.
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Content language">
            {LANGUAGES.map(({ code, label }) => (
              <Button
                key={code}
                size="sm"
                variant={language === code ? "default" : "outline"}
                aria-pressed={language === code}
                onClick={() => setLanguage(code)}
              >
                {label} ({lesson.items.filter((item) => item.language === code).length})
              </Button>
            ))}
          </div>
          <Button size="sm" className="gap-1.5" onClick={() => setEditing(null)}>
            <Plus className="w-4 h-4" /> Add content
          </Button>
        </div>

        {items.length === 0 ? (
          <p className="bg-card rounded-xl border border-border p-12 text-center font-body text-sm text-muted-foreground">
            No {LANGUAGES.find((l) => l.code === language)?.label} content yet. Add a video, reading, story, picture,
            activity or PDF.
          </p>
        ) : (
          <ol className="bg-card rounded-xl border border-border divide-y divide-border">
            {items.map((item, i) => (
              <li key={item.id} className="flex flex-wrap items-center justify-between gap-2 p-4">
                <div className="min-w-0 space-y-0.5 font-body">
                  <p className="text-xs text-muted-foreground">{ITEM_LABEL[item.type]}</p>
                  <p lang={language} className="text-sm font-medium text-foreground break-words">
                    {item.title}
                  </p>
                  {item.media_url && (
                    <a
                      href={resolveAssetUrl(item.media_url)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                    >
                      Open <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                <RowActions
                  name={item.title}
                  isFirst={i === 0}
                  isLast={i === items.length - 1}
                  disabled={isBusy}
                  onMove={(step) => {
                    const ids = moveId(items, item.id, step);
                    if (ids) void run(() => learningAdminApi.orderItems(id, language, ids));
                  }}
                  onEdit={() => setEditing(item)}
                  onDelete={() => {
                    if (confirm(`Delete "${item.title}"? This cannot be undone.`)) {
                      void run(() => learningAdminApi.removeItem(item.id), "Deleted");
                    }
                  }}
                />
              </li>
            ))}
          </ol>
        )}
      </main>
      {editing !== undefined && (
        <LessonItemDialog
          lessonId={id}
          language={language}
          item={editing}
          isPreviewLesson={lesson.is_preview}
          onClose={() => setEditing(undefined)}
        />
      )}
      {isEditingLesson && (
        <NodeDialog
          target={{ kind: "lessons", parentId: chapter.id, node: lesson }}
          onClose={() => setIsEditingLesson(false)}
        />
      )}
    </AdminLayout>
  );
};

export default AdminLesson;
