import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQueryClient, useQuery } from "@tanstack/react-query";
import { toast } from "@/hooks/use-toast";
import { AdminSidebarProvider, useSidebarState } from "@/components/admin/AdminSidebarContext";
import AdminSidebar from "@/components/admin/AdminSidebar";
import EditorTopBar from "@/components/admin/editor/EditorTopBar";
import EditorTitleInput from "@/components/admin/editor/EditorTitleInput";
import EditorImageUpload from "@/components/admin/editor/EditorImageUpload";
import EditorContent from "@/components/admin/editor/EditorContent";
import EditorSidebar from "@/components/admin/editor/EditorSidebar";
import { blogsAdminApi } from "@/api/index";
import { excerptFromHtml, getBlogHtml } from "@/lib/blogContent";
import type { ContentStatus } from "@/api/types/models";

const AdminBlogEditorInner = () => {
  const navigate = useNavigate();
  const params = useParams<{ id?: string }>();
  const editId = params.id;

  const { collapsed, isMobile, mobileOpen, setMobileOpen } = useSidebarState();
  const qc = useQueryClient();

  const [title, setTitle] = useState("");
  const [featuredImage, setFeaturedImage] = useState<string | null>(null);
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"draft" | "published">("draft");
  const [publishDate, setPublishDate] = useState<Date | undefined>(new Date());
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [author, setAuthor] = useState("Vrajesh Das");
  const [excerpt, setExcerpt] = useState("");
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isPreview, setIsPreview] = useState(false);

  const autoSaveTimer = useRef<ReturnType<typeof setTimeout>>();

  const { data: existing, isPending: loadingBlog } = useQuery({
    queryKey: ["admin", "blogs", editId],
    queryFn: () => blogsAdminApi.get(editId!),
    enabled: Boolean(editId),
  });

  useEffect(() => {
    if (!existing) return;
    setTitle(existing.title);
    setContent(getBlogHtml(existing.content));
    setCategory(existing.category ?? "");
    setTags(existing.tags ?? []);
    setAuthor(existing.author_name);
    setMetaTitle(existing.meta_title ?? "");
    setMetaDescription(existing.meta_description ?? "");
    setExcerpt(existing.excerpt ?? "");
    const st = existing.status === "published" ? "published" : "draft";
    setStatus(st as "draft" | "published");
    if (existing.published_at) setPublishDate(new Date(existing.published_at));
    if (existing.cover_image_url) setFeaturedImage(existing.cover_image_url);
  }, [existing]);

  const buildPayload = useCallback(() => {
    const ex = excerpt.trim() || excerptFromHtml(content);
    const httpCover = featuredImage?.startsWith("http") ? featuredImage : null;
    const cover_image_url: string | null =
      httpCover ?? existing?.cover_image_url ?? null;

    const apiStatus: ContentStatus =
      status === "published" ? "published" : "draft";

    return {
      title: title.trim() || "Untitled",
      content: { html: content },
      category: category.trim() || "general",
      excerpt: ex || null,
      cover_image_url: cover_image_url ?? null,
      tags,
      meta_title: metaTitle.trim() || null,
      meta_description: metaDescription.trim() || null,
      author_name: author.trim() || "Admin",
      status: apiStatus,
      published_at: publishDate ? publishDate.toISOString() : null,
    };
  }, [
    excerpt,
    content,
    category,
    tags,
    metaTitle,
    metaDescription,
    author,
    status,
    publishDate,
    title,
    featuredImage,
    existing?.cover_image_url,
  ]);

  const saveDraft = useCallback(async () => {
    if (!title.trim()) {
      toast({
        title: "Title recommended",
        description: "Please add at least a working title.",
        variant: "destructive",
      });
      return;
    }

    const payload = { ...buildPayload(), status: "draft" as const };

    try {
      setIsSaving(true);
      if (editId) await blogsAdminApi.update(editId, payload);
      else {
        await blogsAdminApi.create(payload);
      }
      setLastSaved(new Date().toLocaleTimeString());
      await qc.invalidateQueries({ queryKey: ["admin", "blogs"] });
      toast({ title: "Saved", description: "Draft synced with the server." });
    } catch {
      toast({
        title: "Save failed",
        description: "Check your session or network.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  }, [buildPayload, qc, editId, title]);

  const publish = useCallback(async () => {
    if (!title.trim()) {
      toast({
        title: "Title required",
        description: "Please add a title before publishing.",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsSaving(true);
      const payload = { ...buildPayload(), status: "published" as const };

      if (editId) {
        await blogsAdminApi.update(editId, payload);
        await qc.invalidateQueries({ queryKey: ["admin", "blogs"] });
        toast({ title: "Blog published!", description: "Changes are live." });
      } else {
        const created = await blogsAdminApi.create(payload);
        await qc.invalidateQueries({ queryKey: ["admin", "blogs"] });
        toast({ title: "Blog published!", description: "Your blog post is now live." });
        navigate(`/admin/blogs/${created.id}/edit`, { replace: true });
      }

      setStatus("published");
      setLastSaved(new Date().toLocaleTimeString());
    } catch {
      toast({
        title: "Could not publish",
        description: "Verify required fields match API limits.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  }, [title, buildPayload, qc, editId, navigate]);

  useEffect(() => {
    if (title || content) {
      clearTimeout(autoSaveTimer.current);
      autoSaveTimer.current = setTimeout(saveDraft, 45000);
    }
    return () => clearTimeout(autoSaveTimer.current);
  }, [title, content, saveDraft]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        saveDraft();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [saveDraft]);

  const loading = loadingBlog && Boolean(editId);

  const excerptInput = (
    <div className="space-y-1.5">
      <label className="font-body text-sm text-foreground">
        Excerpt
        <textarea
          className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-body min-h-[80px]"
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          placeholder="Shown in archives; leave empty to derive from body."
        />
      </label>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex relative">
      {isMobile && mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/35"
          onClick={() => setMobileOpen(false)}
          aria-label="Close sidebar overlay"
        />
      )}
      <AdminSidebar />
      <div className={`flex-1 min-w-0 flex flex-col transition-all duration-300 ${isMobile ? "" : collapsed ? "ml-16" : "ml-56"}`}>
        <EditorTopBar
          onSaveDraft={saveDraft}
          onPublish={publish}
          onPreview={() => setIsPreview(!isPreview)}
          isSaving={isSaving}
          lastSaved={lastSaved ?? undefined}
        />
        <div className="flex-1 p-3 sm:p-4 lg:p-6">
          {loading ? (
            <p className="text-sm text-muted-foreground py-24 text-center">Loading draft…</p>
          ) : (
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-4 lg:gap-6">
              <div className="flex-1 min-w-0 space-y-6">
                {isPreview ? (
                  <div className="bg-card rounded-xl border border-border p-8 space-y-6">
                    <p className="text-xs font-body text-muted-foreground uppercase tracking-wider">Preview Mode</p>
                    {featuredImage ? (
                      <img src={featuredImage} alt="Featured" className="w-full h-64 object-cover rounded-xl" />
                    ) : null}
                    <h1 className="font-heading text-4xl font-bold text-foreground">
                      {title || "Untitled Post"}
                    </h1>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground font-body">
                      <span>{author}</span>
                      <span>•</span>
                      <span>{publishDate ? publishDate.toLocaleDateString() : "No date"}</span>
                      {category ? (
                        <>
                          <span>•</span>
                          <span className="capitalize">{category}</span>
                        </>
                      ) : null}
                    </div>
                    <div
                      className="prose prose-headings:font-heading prose-p:font-body max-w-none text-foreground"
                      dangerouslySetInnerHTML={{ __html: content || "<p class='text-muted-foreground'>No content yet…</p>" }}
                    />
                  </div>
                ) : (
                  <>
                    <EditorTitleInput value={title} onChange={setTitle} />
                    <EditorImageUpload image={featuredImage} onImageChange={setFeaturedImage} />
                    {excerptInput}
                    <EditorContent value={content} onChange={setContent} onSave={saveDraft} />
                  </>
                )}
              </div>
              <div className="w-full lg:w-72 shrink-0">
                <EditorSidebar
                  status={status}
                  onStatusChange={setStatus}
                  publishDate={publishDate}
                  onPublishDateChange={setPublishDate}
                  category={category}
                  onCategoryChange={setCategory}
                  tags={tags}
                  onTagsChange={setTags}
                  metaTitle={metaTitle}
                  onMetaTitleChange={setMetaTitle}
                  metaDescription={metaDescription}
                  onMetaDescriptionChange={setMetaDescription}
                  author={author}
                  onAuthorChange={setAuthor}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const AdminBlogEditor = () => (
  <AdminSidebarProvider>
    <AdminBlogEditorInner />
  </AdminSidebarProvider>
);

export default AdminBlogEditor;
