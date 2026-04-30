import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, FileText, GraduationCap, Calendar, Image, Settings, LogOut, PanelLeftClose, PanelLeft } from "lucide-react";
import adminAvatar from "@/assets/admin-avatar.jpg";
import { useSidebarState } from "./AdminSidebarContext";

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
  const { collapsed, toggle } = useSidebarState();

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-card border-r border-border flex flex-col z-40 transition-all duration-300 ${
        collapsed ? "w-16" : "w-56"
      }`}
    >
      {/* Logo + Toggle */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        {!collapsed && (
          <Link to="/admin" className="flex items-center gap-2">
            <span className="text-2xl">🕉</span>
            <span className="font-heading text-xl font-bold text-foreground">Bhaktigurukul.com</span>
            <span className="text-sm text-muted-foreground font-body">Admin</span>
          </Link>
        )}
        <button
          onClick={toggle}
          className={`p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors ${
            collapsed ? "mx-auto" : ""
          }`}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <PanelLeft className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              title={collapsed ? item.label : undefined}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-body transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              } ${collapsed ? "justify-center px-0" : ""}`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              {!collapsed && item.label}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className="border-t border-border p-3 space-y-3">
        <div className={`flex items-center gap-3 ${collapsed ? "justify-center" : ""}`}>
          <img src={adminAvatar} alt="Admin" className="w-9 h-9 rounded-full object-cover shrink-0" />
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground truncate">Admin User</p>
              <p className="text-xs text-muted-foreground truncate">admin@vrajesh.com</p>
            </div>
          )}
        </div>
        <Link
          to="/"
          title={collapsed ? "Logout" : undefined}
          className={`flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!collapsed && "Logout"}
        </Link>
      </div>
    </aside>
  );
};

export default AdminSidebar;
