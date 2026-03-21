import { FileText, GraduationCap, Calendar, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const activities = [
  {
    icon: FileText,
    title: "Published new blog",
    subtitle: "The Science of Karma",
    status: "Published",
    date: "April 20, 2024",
  },
  {
    icon: GraduationCap,
    title: "Created new course",
    subtitle: "Introduction to Mindfulness",
    status: "Published",
    date: "March 22, 2023",
  },
  {
    icon: Calendar,
    title: "Edited event",
    subtitle: "Full Moon Yoga Retreat",
    status: "Unpublished",
    date: "March 10, 2023",
  },
  {
    icon: FileText,
    title: "Recognizing Signs of Spiritual Awakening",
    subtitle: "How to Manage Stress Effectively",
    status: "Published",
    date: "April 5, 2023",
  },
  {
    icon: FileText,
    title: "Published blog",
    subtitle: "Meditation: Tips for Beginners",
    status: "Published",
    date: "April 8, 2023",
  },
];

const AdminActivity = () => {
  return (
    <div className="bg-card rounded-xl border border-border shadow-soft">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <h2 className="text-lg font-heading font-semibold text-foreground">Recent Activity</h2>
        <button className="text-sm text-primary hover:underline font-body flex items-center gap-1">
          View All <span>›</span>
        </button>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-[1fr_auto_auto] gap-4 px-5 py-2.5 border-b border-border text-xs font-medium text-muted-foreground uppercase tracking-wider font-body">
        <span>Activity</span>
        <span>Date</span>
        <span>Actions</span>
      </div>

      {/* Rows */}
      <div className="divide-y divide-border">
        {activities.map((item, i) => (
          <div key={i} className="grid grid-cols-[1fr_auto_auto] gap-4 items-center px-5 py-3.5">
            <div className="flex items-center gap-3 min-w-0">
              <item.icon className="w-4 h-4 text-muted-foreground shrink-0" />
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-medium text-foreground">{item.title}</span>
                  <Badge
                    variant={item.status === "Published" ? "default" : "destructive"}
                    className={`text-[10px] px-2 py-0.5 ${
                      item.status === "Published"
                        ? "bg-accent text-accent-foreground"
                        : "bg-destructive/10 text-destructive border-destructive/20"
                    }`}
                  >
                    {item.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground truncate">{item.subtitle}</p>
              </div>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">{item.date}</span>
            <button className="p-1.5 rounded hover:bg-secondary transition-colors">
              <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminActivity;
