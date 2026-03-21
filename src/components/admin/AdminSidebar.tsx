import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, FileText, GraduationCap, Calendar, Image, Settings, LogOut } from "lucide-react";
import adminAvatar from "@/assets/admin-avatar.jpg";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/admin" },
  { label: "Blogs", icon: FileText, path: "/admin/blogs" },
  { label: "Courses", icon: GraduationCap, path: "/admin/courses" },
  { label: "Events", icon: Calendar, path: "/admin/events" },
  { label: "Media", icon: Image, path: "/admin/media" },
  { label: "Settings", icon: Settings, path: "/admin/settings" },
];

const AdminSidebar = () => {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 h-screen w-56 bg-card border-r border-border flex flex-col z-40">
      {/* Logo */}
      <div className="p-5 border-b border-border">
        <Link to="/admin" className="flex items-center gap-2">
          <span className="text-2xl">🕉</span>
          <span className="font-heading text-xl font-bold text-foreground">Vrajesh</span>
          <span className="text-sm text-muted-foreground font-body">Admin</span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-body transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className="border-t border-border p-4 space-y-3">
        <div className="flex items-center gap-3">
          <img src={adminAvatar} alt="Admin" className="w-9 h-9 rounded-full object-cover" />
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground truncate">Admin User</p>
            <p className="text-xs text-muted-foreground truncate">admin@vrajesh.com</p>
          </div>
        </div>
        <Link
          to="/"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </Link>
      </div>
    </aside>
  );
};

export default AdminSidebar;
