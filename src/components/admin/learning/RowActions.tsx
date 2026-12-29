import type { ReactNode } from "react";
import { ArrowDown, ArrowUp, Pencil, Trash2 } from "lucide-react";

interface RowActionsProps {
  name: string;
  isFirst: boolean;
  isLast: boolean;
  disabled: boolean;
  onMove: (step: -1 | 1) => void;
  onEdit: () => void;
  onDelete: () => void;
}

const RowActions = ({ name, isFirst, isLast, disabled, onMove, onEdit, onDelete }: RowActionsProps) => {
  const button = (label: string, icon: ReactNode, onClick: () => void, off = false) => (
    <button
      type="button"
      aria-label={`${label} ${name}`}
      title={label}
      disabled={disabled || off}
      onClick={onClick}
      className="p-2 rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors disabled:opacity-30 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {icon}
    </button>
  );
  return (
    <div className="flex items-center shrink-0">
      {button("Move up", <ArrowUp className="w-4 h-4" />, () => onMove(-1), isFirst)}
      {button("Move down", <ArrowDown className="w-4 h-4" />, () => onMove(1), isLast)}
      {button("Edit", <Pencil className="w-4 h-4" />, onEdit)}
      {button("Delete", <Trash2 className="w-4 h-4 text-destructive" />, onDelete)}
    </div>
  );
};

export default RowActions;
