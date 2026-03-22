import {
  Bold, Italic, Heading1, Heading2, Heading3,
  List, ListOrdered, Quote, Link2, Image, Minus
} from "lucide-react";

interface ToolbarAction {
  icon: React.ElementType;
  label: string;
  action: string;
  shortcut?: string;
}

const tools: ToolbarAction[] = [
  { icon: Heading1, label: "Heading 1", action: "h1" },
  { icon: Heading2, label: "Heading 2", action: "h2" },
  { icon: Heading3, label: "Heading 3", action: "h3" },
  { icon: Bold, label: "Bold", action: "bold", shortcut: "Ctrl+B" },
  { icon: Italic, label: "Italic", action: "italic", shortcut: "Ctrl+I" },
  { icon: List, label: "Bullet List", action: "ul" },
  { icon: ListOrdered, label: "Numbered List", action: "ol" },
  { icon: Quote, label: "Quote", action: "quote" },
  { icon: Link2, label: "Link", action: "link" },
  { icon: Image, label: "Image", action: "image" },
  { icon: Minus, label: "Divider", action: "hr" },
];

interface EditorToolbarProps {
  onAction: (action: string) => void;
  activeFormats?: string[];
}

const EditorToolbar = ({ onAction, activeFormats = [] }: EditorToolbarProps) => {
  return (
    <div className="flex items-center gap-0.5 flex-wrap border border-border rounded-lg px-2 py-1.5 bg-card">
      {tools.map((tool, i) => {
        const isActive = activeFormats.includes(tool.action);
        const showDivider = i === 3 || i === 5 || i === 7 || i === 9;
        return (
          <span key={tool.action} className="contents">
            {showDivider && <span className="w-px h-5 bg-border mx-1" />}
            <button
              type="button"
              onClick={() => onAction(tool.action)}
              title={`${tool.label}${tool.shortcut ? ` (${tool.shortcut})` : ""}`}
              className={`p-1.5 rounded-md transition-colors ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <tool.icon className="w-4 h-4" />
            </button>
          </span>
        );
      })}
    </div>
  );
};

export default EditorToolbar;
