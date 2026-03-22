import { ArrowLeft, Eye, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface EditorTopBarProps {
  onSaveDraft: () => void;
  onPublish: () => void;
  onPreview: () => void;
  isSaving?: boolean;
  lastSaved?: string;
}

const EditorTopBar = ({ onSaveDraft, onPublish, onPreview, isSaving, lastSaved }: EditorTopBarProps) => {
  return (
    <div className="sticky top-0 z-30 bg-card/95 backdrop-blur-sm border-b border-border px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Link
          to="/admin/blogs"
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors font-body"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
        <div className="h-5 w-px bg-border" />
        <h1 className="font-heading text-xl font-semibold text-foreground">Create New Blog</h1>
        {lastSaved && (
          <span className="text-xs text-muted-foreground font-body">
            {isSaving ? "Saving…" : `Last saved ${lastSaved}`}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={onPreview} className="font-body gap-1.5">
          <Eye className="w-3.5 h-3.5" />
          Preview
        </Button>
        <Button variant="secondary" size="sm" onClick={onSaveDraft} className="font-body gap-1.5">
          <Save className="w-3.5 h-3.5" />
          Save Draft
        </Button>
        <Button size="sm" onClick={onPublish} className="font-body bg-primary hover:bg-primary/90">
          Publish
        </Button>
      </div>
    </div>
  );
};

export default EditorTopBar;
