import { useState, useCallback, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import { AdminSidebarProvider, useSidebarState } from "@/components/admin/AdminSidebarContext";
import AdminSidebar from "@/components/admin/AdminSidebar";
import EditorTopBar from "@/components/admin/editor/EditorTopBar";
import EditorTitleInput from "@/components/admin/editor/EditorTitleInput";
import EditorImageUpload from "@/components/admin/editor/EditorImageUpload";
import EditorContent from "@/components/admin/editor/EditorContent";
import EditorSidebar from "@/components/admin/editor/EditorSidebar";

const AdminBlogEditorInner = () => {
  const navigate = useNavigate();
  const { collapsed } = useSidebarState();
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
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const autoSaveTimer = useRef<ReturnType<typeof setTimeout>>();

  const saveDraft = useCallback(() => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setLastSaved(new Date().toLocaleTimeString());
      toast({ title: "Draft saved", description: "Your changes have been saved." });
    }, 600);
  }, []);

  const publish = useCallback(() => {
    if (!title.trim()) {
      toast({ title: "Title required", description: "Please add a title before publishing.", variant: "destructive" });
      return;
    }
    setStatus("published");
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setLastSaved(new Date().toLocaleTimeString());
      toast({ title: "Blog published!", description: "Your blog post is now live." });
    }, 800);
  }, [title]);

  useEffect(() => {
    if (title || content) {
      clearTimeout(autoSaveTimer.current);
      autoSaveTimer.current = setTimeout(saveDraft, 30000);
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

  return (
    <div className="min-h-screen bg-background flex">
      <AdminSidebar />
      <div className={`flex-1 flex flex-col transition-all duration-300 ${collapsed ? "ml-16" : "ml-56"}`}>
        <EditorTopBar
          onSaveDraft={saveDraft}
          onPublish={publish}
          onPreview={() => setIsPreview(!isPreview)}
          isSaving={isSaving}
          lastSaved={lastSaved ?? undefined}
        />
        <div className="flex-1 p-6">
          <div className="max-w-6xl mx-auto flex gap-6">
            <div className="flex-1 min-w-0 space-y-6">
              {isPreview ? (
                <div className="bg-card rounded-xl border border-border p-8 space-y-6">
                  <p className="text-xs font-body text-muted-foreground uppercase tracking-wider">Preview Mode</p>
                  {featuredImage && (
                    <img src={featuredImage} alt="Featured" className="w-full h-64 object-cover rounded-xl" />
                  )}
                  <h1 className="font-heading text-4xl font-bold text-foreground">
                    {title || "Untitled Post"}
                  </h1>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground font-body">
                    <span>{author}</span>
                    <span>•</span>
                    <span>{publishDate ? publishDate.toLocaleDateString() : "No date"}</span>
                    {category && (
                      <>
                        <span>•</span>
                        <span className="capitalize">{category}</span>
                      </>
                    )}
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
                  <EditorContent value={content} onChange={setContent} onSave={saveDraft} />
                </>
              )}
            </div>
            <div className="w-72 shrink-0 hidden lg:block">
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
