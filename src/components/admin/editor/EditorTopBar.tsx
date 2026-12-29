import { ArrowLeft, Eye, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface EditorTopBarProps {
  onSaveDraft: () => void;
  onPublish: () => void;
  onPreview: () => void;
  isSaving?: boolean;
  isBusy?: boolean;
  /** The post is already on the website. */
  isLive?: boolean;
  lastSaved?: string;
}

const EditorTopBar = ({ onSaveDraft, onPublish, onPreview, isSaving, isBusy, isLive, lastSaved }: EditorTopBarProps) => {
  return (
    <div className="sticky top-0 z-30 bg-card/95 backdrop-blur-sm border-b border-border px-3 sm:px-4 lg:px-6 py-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex min-w-0 items-center gap-2 sm:gap-3 lg:gap-4">
        <Link
          to="/admin/blogs"
          className="shrink-0 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors font-body"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
        <div className="hidden sm:block h-5 w-px bg-border" />
        <h1 className="font-heading text-lg sm:text-xl font-semibold text-foreground truncate">{isLive ? "Edit Published Blog" : "Write Blog"}</h1>
        {lastSaved && (
          <span className="hidden md:inline text-xs text-muted-foreground font-body shrink-0">
            {isSaving ? "Saving…" : `Last saved ${lastSaved}`}
          </span>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" onClick={onPreview} className="font-body gap-1.5">
          <Eye className="w-3.5 h-3.5" />
          Preview
        </Button>
        <Button variant="secondary" size="sm" onClick={onSaveDraft} disabled={isBusy} className="font-body gap-1.5">
          <Save className="w-3.5 h-3.5" />
          {isLive ? "Move to Draft" : "Save Draft"}
        </Button>
        <Button size="sm" onClick={onPublish} disabled={isBusy} className="font-body bg-primary hover:bg-primary/90">
          {isLive ? "Update" : "Publish"}
        </Button>
      </div>
    </div>
  );
};

export default EditorTopBar;
