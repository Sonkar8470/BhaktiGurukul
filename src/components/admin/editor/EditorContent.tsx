import { useRef, useEffect, useCallback } from "react";
import EditorToolbar from "./EditorToolbar";

interface EditorContentProps {
  value: string;
  onChange: (val: string) => void;
  onSave?: () => void;
}

const EditorContent = ({ value, onChange, onSave }: EditorContentProps) => {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Runs when a saved post arrives. While typing, both are already the same.
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value;
    }
  }, [value]);

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const execCommand = useCallback((action: string) => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.focus();

    switch (action) {
      case "h1":
        document.execCommand("formatBlock", false, "h1");
        break;
      case "h2":
        document.execCommand("formatBlock", false, "h2");
        break;
      case "h3":
        document.execCommand("formatBlock", false, "h3");
        break;
      case "bold":
        document.execCommand("bold");
        break;
      case "italic":
        document.execCommand("italic");
        break;
      case "ul":
        document.execCommand("insertUnorderedList");
        break;
      case "ol":
        document.execCommand("insertOrderedList");
        break;
      case "quote":
        document.execCommand("formatBlock", false, "blockquote");
        break;
      case "link": {
        const url = prompt("Enter URL:");
        if (url) document.execCommand("createLink", false, url);
        break;
      }
      case "image": {
        const src = prompt("Enter image URL:");
        if (src) document.execCommand("insertImage", false, src);
        break;
      }
      case "hr":
        document.execCommand("insertHorizontalRule");
        break;
    }
    handleInput();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "s") {
      e.preventDefault();
      onSave?.();
    }
  };

  return (
    <div className="space-y-3">
      <EditorToolbar onAction={execCommand} />
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        onKeyDown={handleKeyDown}
        data-placeholder="Start writing your blog post…"
        className="min-h-[400px] outline-none font-body text-foreground text-base leading-relaxed
          prose prose-headings:font-heading prose-headings:text-foreground
          prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl
          prose-p:my-3 prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-muted-foreground
          prose-a:text-primary prose-a:underline
          prose-img:rounded-xl prose-img:max-w-full
          prose-hr:border-border
          prose-ul:list-disc prose-ol:list-decimal prose-li:my-1
          empty:before:content-[attr(data-placeholder)] empty:before:text-muted-foreground/50 empty:before:pointer-events-none
          p-4 rounded-xl border border-border bg-background focus-within:border-primary/30 transition-colors"
      />
    </div>
  );
};

export default EditorContent;
