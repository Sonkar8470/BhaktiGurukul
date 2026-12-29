import type { ContentStatus } from "@/api/types/models";
import { Badge } from "@/components/ui/badge";

const LABEL: Record<ContentStatus, string> = { draft: "Draft", published: "Published", archived: "Archived" };

const StatusBadge = ({ status }: { status: ContentStatus }) => (
  <Badge
    className={`text-[10px] font-body shrink-0 pointer-events-none ${
      status === "published" ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
    }`}
  >
    {LABEL[status]}
  </Badge>
);

export default StatusBadge;
