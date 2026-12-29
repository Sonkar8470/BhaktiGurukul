import { useState } from "react";
import type { FormEvent } from "react";
import { Loader2, Upload } from "lucide-react";
import { learningAdminApi, mediaAdminApi } from "@/api/index";
import type { ApiError, LanguageCode, LessonItemDto, LessonItemType } from "@/api/index";
import EditorContent from "@/components/admin/editor/EditorContent";
import FormField, { selectClass } from "@/components/admin/FormField";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useLearningAction } from "@/hooks/useLearningAction";
import { ITEM_LABEL, isTextItem, LANGUAGES } from "@/lib/learning";

const ACCEPT: Partial<Record<LessonItemType, string>> = {
  image: "image/jpeg,image/png,image/webp,image/gif",
  download: ".pdf,.doc,.docx",
};

interface LessonItemDialogProps {
  lessonId: string;
  language: LanguageCode;
  /** null = add a new item */
  item: LessonItemDto | null;
  isPreviewLesson: boolean;
  onClose: () => void;
}

/** Mount it only while open, so every opening starts with fresh values. */
const LessonItemDialog = ({ lessonId, language, item, isPreviewLesson, onClose }: LessonItemDialogProps) => {
  const { run, isBusy } = useLearningAction();
  const [type, setType] = useState<LessonItemType>(item?.type ?? "video");
  const [title, setTitle] = useState(item?.title ?? "");
  const [body, setBody] = useState(item?.body ?? "");
  const [mediaUrl, setMediaUrl] = useState(item?.media_url ?? "");
  const [errors, setErrors] = useState<{ title?: string; content?: string }>({});
  const [isUploading, setIsUploading] = useState(false);
  const needsText = isTextItem(type);
  const accept = ACCEPT[type];

  const upload = async (file: File | undefined) => {
    if (!file) return;
    setIsUploading(true);
    try {
      const saved = await mediaAdminApi.upload(file, title.trim() || undefined);
      setMediaUrl(saved.public_url);
      setErrors((prev) => ({ ...prev, content: undefined }));
    } catch (error) {
      setErrors((prev) => ({ ...prev, content: (error as ApiError).message }));
    } finally {
      setIsUploading(false);
    }
  };

  const save = async (e: FormEvent) => {
    e.preventDefault();
    const link = mediaUrl.trim();
    const next: typeof errors = {};
    if (!title.trim()) next.title = "Title is required";
    if (!needsText && !link) next.content = accept ? "Upload a file or paste a link" : "Paste the video link";
    else if (!needsText && !/^(https?:\/\/\S+|\/uploads\/\S+)$/i.test(link)) {
      next.content = "Enter a full link starting with https://";
    }
    setErrors(next);
    if (next.title || next.content) return;

    // Text and link of the other kind are cleared, so nothing hidden stays saved.
    const data = {
      type,
      language,
      title: title.trim(),
      body: needsText ? body : null,
      media_url: needsText ? null : link,
    };
    const ok = await run(
      () => (item ? learningAdminApi.updateItem(item.id, data) : learningAdminApi.createItem(lessonId, data)),
      "Saved",
    );
    if (ok) onClose();
  };

  return (
    <Dialog open onOpenChange={(open) => !open && !isBusy && !isUploading && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">
            {item ? "Edit" : "Add"} {LANGUAGES.find((l) => l.code === language)?.label} content
          </DialogTitle>
          <DialogDescription className="font-body">Each language has its own videos, text and files.</DialogDescription>
        </DialogHeader>
        <form onSubmit={save} className="space-y-4 min-w-0" noValidate>
          <FormField id="item-type" label="Type">
            <select
              id="item-type"
              className={selectClass}
              value={type}
              onChange={(e) => {
                setType(e.target.value as LessonItemType);
                setErrors({});
              }}
            >
              {Object.entries(ITEM_LABEL).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </FormField>
          <FormField id="item-title" label="Title" error={errors.title}>
            <Input
              id="item-title"
              lang={language}
              maxLength={500}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </FormField>

          {needsText ? (
            <div className="space-y-1.5" lang={language}>
              <p className="font-body text-sm font-medium">Text</p>
              <EditorContent value={body} onChange={setBody} />
            </div>
          ) : (
            <>
              <FormField
                id="item-link"
                label={type === "video" ? "Video link" : "File"}
                error={errors.content}
                hint={type === "video" ? "For example, a YouTube link" : "Upload a file up to 25 MB, or paste a link"}
              >
                <div className="flex gap-2">
                  <Input
                    id="item-link"
                    placeholder="https://"
                    value={mediaUrl}
                    onChange={(e) => setMediaUrl(e.target.value)}
                  />
                  {accept && (
                    <Button asChild variant="secondary" className="shrink-0 cursor-pointer gap-1.5">
                      <label>
                        <input
                          type="file"
                          accept={accept}
                          className="sr-only"
                          aria-label="Upload file"
                          disabled={isUploading}
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            e.target.value = "";
                            void upload(file);
                          }}
                        />
                        {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                        {isUploading ? "Uploading…" : "Upload"}
                      </label>
                    </Button>
                  )}
                </div>
              </FormField>
              {!isPreviewLesson && (
                <p className="rounded-lg bg-muted px-4 py-3 text-xs font-body text-foreground">
                  For now, anyone who has the link can open this {type === "video" ? "video" : "file"}, even though the
                  lesson needs a login. Private files and videos are not set up yet.
                </p>
              )}
            </>
          )}

          <DialogFooter className="gap-2 sm:gap-0">
            <Button type="button" variant="outline" onClick={onClose} disabled={isBusy || isUploading}>
              Cancel
            </Button>
            <Button type="submit" disabled={isBusy || isUploading}>
              {isBusy ? "Saving…" : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default LessonItemDialog;
