import { useState } from "react";
import type { FormEvent } from "react";
import { learningAdminApi } from "@/api/index";
import type { LearningNodeDto, LessonDto, LocalizedText, NodeKind } from "@/api/index";
import type { ContentStatus } from "@/api/types/models";
import FormField, { selectClass } from "@/components/admin/FormField";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLearningAction } from "@/hooks/useLearningAction";
import { LANGUAGES, NODE_LABEL } from "@/lib/learning";

export interface NodeDialogTarget {
  kind: NodeKind;
  parentId: string;
  /** Missing = add a new one */
  node?: LearningNodeDto | LessonDto;
}

/** Mount it only while open, so every opening starts with fresh values. */
const NodeDialog = ({ target, onClose }: { target: NodeDialogTarget; onClose: () => void }) => {
  const { kind, parentId, node } = target;
  const label = NODE_LABEL[kind];
  const { run, isBusy } = useLearningAction();
  const [title, setTitle] = useState<LocalizedText>(node?.title ?? {});
  const [description, setDescription] = useState<LocalizedText>(node?.description ?? {});
  const [status, setStatus] = useState<ContentStatus>(node?.status ?? "draft");
  const [isPreview, setIsPreview] = useState(Boolean(node && "is_preview" in node && node.is_preview));
  const [error, setError] = useState("");

  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.en?.trim()) {
      setError("The English title is required");
      document.getElementById("node-title-en")?.focus();
      return;
    }
    const body = { title, description, status, ...(kind === "lessons" && { is_preview: isPreview }) };
    const ok = await run(
      () => (node ? learningAdminApi.updateNode(kind, node.id, body) : learningAdminApi.createNode(kind, parentId, body)),
      "Saved",
    );
    if (ok) onClose();
  };

  return (
    <Dialog open onOpenChange={(open) => !open && !isBusy && onClose()}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">
            {node ? "Edit" : "New"} {label}
          </DialogTitle>
          <DialogDescription className="font-body">
            Hindi and Marathi can be added later. Until then, the English title is used.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={save} className="space-y-4" noValidate>
          {LANGUAGES.map(({ code, label: language }) => (
            <FormField
              key={code}
              id={`node-title-${code}`}
              label={`Title in ${language}${code === "en" ? "" : " (optional)"}`}
              error={code === "en" ? error : undefined}
            >
              <Input
                id={`node-title-${code}`}
                lang={code}
                maxLength={500}
                value={title[code] ?? ""}
                onChange={(e) => {
                  setTitle({ ...title, [code]: e.target.value });
                  if (code === "en") setError("");
                }}
              />
            </FormField>
          ))}

          <details className="rounded-lg border border-border px-4 py-3">
            <summary className="cursor-pointer font-body text-sm font-medium">Short description (optional)</summary>
            <div className="space-y-4 pt-4">
              {LANGUAGES.map(({ code, label: language }) => (
                <FormField key={code} id={`node-description-${code}`} label={language}>
                  <Textarea
                    id={`node-description-${code}`}
                    lang={code}
                    rows={2}
                    maxLength={5000}
                    value={description[code] ?? ""}
                    onChange={(e) => setDescription({ ...description, [code]: e.target.value })}
                  />
                </FormField>
              ))}
            </div>
          </details>

          <FormField id="node-status" label="Status">
            <select
              id="node-status"
              className={selectClass}
              value={status}
              onChange={(e) => setStatus(e.target.value as ContentStatus)}
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </FormField>

          {kind === "lessons" && (
            <label className="flex items-start gap-2 text-sm font-body">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4"
                checked={isPreview}
                onChange={(e) => setIsPreview(e.target.checked)}
              />
              <span>
                Demo lesson
                <span className="block text-xs text-muted-foreground">Anyone can open it without logging in.</span>
              </span>
            </label>
          )}

          <DialogFooter className="gap-2 sm:gap-0">
            <Button type="button" variant="outline" onClick={onClose} disabled={isBusy}>
              Cancel
            </Button>
            <Button type="submit" disabled={isBusy}>
              {isBusy ? "Saving…" : `Save ${label}`}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NodeDialog;
