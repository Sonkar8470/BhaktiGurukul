import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, Plus } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { learningAdminApi } from "@/api/index";
import type { LearningNodeDto, NodeKind, OutlineLesson } from "@/api/index";
import AdminLayout from "@/components/admin/AdminLayout";
import NodeDialog from "@/components/admin/learning/NodeDialog";
import type { NodeDialogTarget } from "@/components/admin/learning/NodeDialog";
import RowActions from "@/components/admin/learning/RowActions";
import StatusBadge from "@/components/admin/learning/StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useLearningAction } from "@/hooks/useLearningAction";
import { moveId, NODE_LABEL } from "@/lib/learning";

const MAX_STANDARD = 12;

const AdminLearning = () => {
  const [params, setParams] = useSearchParams();
  const [dialog, setDialog] = useState<NodeDialogTarget | null>(null);
  const { run, isBusy } = useLearningAction();

  const standards = useQuery({
    queryKey: ["admin", "learning", "standards"],
    queryFn: () => learningAdminApi.standards(),
  });
  const list = standards.data ?? [];
  const selected = list.find((s) => s.number === Number(params.get("standard"))) ?? list[0];

  const outline = useQuery({
    queryKey: ["admin", "learning", "outline", selected?.id],
    queryFn: () => learningAdminApi.outline(selected.id),
    enabled: Boolean(selected),
  });
  const subjects = outline.data?.subjects ?? [];
  const nextStandard = Math.max(0, ...list.map((s) => s.number)) + 1;

  const addStandard = async () => {
    if (!confirm(`Add Standard ${nextStandard}?`)) return;
    if (await run(() => learningAdminApi.addStandard(nextStandard), `Standard ${nextStandard} added`)) {
      setParams({ standard: String(nextStandard) });
    }
  };

  const actions = (kind: NodeKind, parentId: string, siblings: LearningNodeDto[], node: LearningNodeDto) => (
    <RowActions
      name={node.title.en ?? ""}
      isFirst={siblings[0].id === node.id}
      isLast={siblings[siblings.length - 1].id === node.id}
      disabled={isBusy}
      onMove={(step) => {
        const ids = moveId(siblings, node.id, step);
        if (ids) void run(() => learningAdminApi.orderNodes(kind, parentId, ids));
      }}
      onEdit={() => setDialog({ kind, parentId, node })}
      onDelete={() => {
        if (confirm(`Delete the ${NODE_LABEL[kind]} "${node.title.en}"?`)) {
          void run(() => learningAdminApi.removeNode(kind, node.id), "Deleted");
        }
      }}
    />
  );

  const addButton = (kind: NodeKind, parentId: string, variant: "default" | "outline" | "ghost") => (
    <Button size="sm" variant={variant} className="gap-1.5" onClick={() => setDialog({ kind, parentId })}>
      <Plus className="w-4 h-4" /> Add {NODE_LABEL[kind]}
    </Button>
  );

  return (
    <AdminLayout>
      <main className="p-4 sm:p-6 space-y-5 max-w-5xl">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">Lessons</h1>
          <p className="text-sm text-muted-foreground font-body mt-1">
            A lesson goes live only when its subject and chapter are published too.
          </p>
        </div>

        {standards.isError ? (
          <LoadError onRetry={() => standards.refetch()} />
        ) : (
          <div className="flex flex-wrap gap-2" role="group" aria-label="Standard">
            {list.map((s) => (
              <Button
                key={s.id}
                size="sm"
                variant={s.id === selected?.id ? "default" : "outline"}
                aria-pressed={s.id === selected?.id}
                aria-label={`Standard ${s.number}${s.is_active ? "" : " (hidden)"}`}
                className={s.is_active ? "" : "line-through opacity-70"}
                onClick={() => setParams({ standard: String(s.number) })}
              >
                {s.number}
              </Button>
            ))}
            {standards.isSuccess && nextStandard <= MAX_STANDARD && (
              <Button size="sm" variant="ghost" className="gap-1.5" onClick={addStandard} disabled={isBusy}>
                <Plus className="w-4 h-4" /> Standard {nextStandard}
              </Button>
            )}
          </div>
        )}

        {selected && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <h2 className="text-xl font-heading font-semibold">Standard {selected.number}</h2>
              <label className="flex items-center gap-2 text-sm font-body">
                <Switch
                  checked={selected.is_active}
                  disabled={isBusy}
                  onCheckedChange={(is_active) =>
                    void run(() => learningAdminApi.updateStandard(selected.id, { is_active }), "Saved")
                  }
                />
                Show on the website
              </label>
            </div>
            {addButton("subjects", selected.id, "default")}
          </div>
        )}

        {outline.isError ? (
          <LoadError onRetry={() => outline.refetch()} />
        ) : outline.isPending ? (
          !standards.isError && <p className="text-sm text-muted-foreground font-body py-12 text-center">Loading…</p>
        ) : subjects.length === 0 ? (
          <div className="bg-card rounded-xl border border-border p-12 text-center">
            <BookOpen className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
            <p className="font-body text-sm text-muted-foreground">
              No subjects yet. Add a subject, then its chapters and lessons.
            </p>
          </div>
        ) : (
          subjects.map((subject) => (
            <section key={subject.id} className="bg-card rounded-xl border border-border">
              <div className="flex flex-wrap items-center justify-between gap-2 p-4 border-b border-border">
                <div className="flex items-center gap-2 min-w-0">
                  <h3 className="font-heading text-lg font-semibold break-words min-w-0">{subject.title.en}</h3>
                  <StatusBadge status={subject.status} />
                </div>
                {actions("subjects", selected.id, subjects, subject)}
              </div>
              <div className="p-4 space-y-5">
                {subject.chapters.map((chapter) => (
                  <div key={chapter.id} className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-x-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <h4 className="font-body font-semibold text-sm break-words min-w-0">{chapter.title.en}</h4>
                        <StatusBadge status={chapter.status} />
                      </div>
                      {actions("chapters", subject.id, subject.chapters, chapter)}
                    </div>
                    <ul className="ml-1 border-l-2 border-border pl-3 sm:pl-4">
                      {chapter.lessons.map((lesson) => (
                        <li key={lesson.id} className="flex flex-wrap items-center justify-between gap-x-2 py-0.5">
                          <LessonLink lesson={lesson} />
                          {actions("lessons", chapter.id, chapter.lessons, lesson)}
                        </li>
                      ))}
                      <li>{addButton("lessons", chapter.id, "ghost")}</li>
                    </ul>
                  </div>
                ))}
                {addButton("chapters", subject.id, "outline")}
              </div>
            </section>
          ))
        )}
      </main>
      {dialog && <NodeDialog target={dialog} onClose={() => setDialog(null)} />}
    </AdminLayout>
  );
};

const LessonLink = ({ lesson }: { lesson: OutlineLesson }) => (
  <div className="flex flex-wrap items-center gap-2 min-w-0">
    <Link
      to={`/admin/learning/lessons/${lesson.id}`}
      className="font-body text-sm text-primary hover:underline break-words min-w-0"
    >
      {lesson.title.en}
    </Link>
    <StatusBadge status={lesson.status} />
    {lesson.is_preview && (
      <Badge variant="outline" className="text-[10px] font-body">
        Demo
      </Badge>
    )}
    <span className="text-xs font-body text-muted-foreground">
      {lesson.languages.length ? lesson.languages.join(", ").toUpperCase() : "No content yet"}
    </span>
  </div>
);

const LoadError = ({ onRetry }: { onRetry: () => void }) => (
  <div className="py-12 text-center space-y-3 font-body text-sm text-muted-foreground">
    <p>Could not load the lessons.</p>
    <Button variant="outline" size="sm" onClick={onRetry}>
      Try again
    </Button>
  </div>
);

export default AdminLearning;
