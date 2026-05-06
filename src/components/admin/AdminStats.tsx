import { FileText, GraduationCap, Calendar, Image } from "lucide-react";
import { dashboardAdminApi } from "@/api/index";
import { useQuery } from "@tanstack/react-query";

const AdminStats = () => {
  const { data, isPending } = useQuery({
    queryKey: ["admin", "dashboard", "summary"],
    queryFn: () => dashboardAdminApi.summary(),
  });

  const stats = [
    { label: "Total Blogs", value: data?.blogs.total ?? 0, icon: FileText, color: "text-primary" },
    { label: "Total Courses", value: data?.courses.total ?? 0, icon: GraduationCap, color: "text-accent" },
    { label: "Total Events", value: data?.events.total ?? 0, icon: Calendar, color: "text-primary" },
    { label: "Media Files", value: data?.media.total ?? 0, icon: Image, color: "text-accent" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-card rounded-xl border border-border p-5 flex items-center gap-4 shadow-soft"
        >
          <div className={`p-2.5 rounded-lg bg-secondary ${stat.color}`}>
            <stat.icon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-heading font-bold text-foreground">
              {isPending ? "—" : stat.value}
            </p>
            <p className="text-sm text-muted-foreground font-body">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminStats;
