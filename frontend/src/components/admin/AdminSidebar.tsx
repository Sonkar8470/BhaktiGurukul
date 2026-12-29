import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { BookOpen, LayoutDashboard, FileText, GraduationCap, Calendar, Image, Inbox, Mail, Settings, ShoppingBag, Package, LogOut, PanelLeftClose, PanelLeft } from "lucide-react";
import adminAvatar from "@/assets/admin-avatar.jpg";
import { useSidebarState } from "./AdminSidebarContext";
import { useInboxCounts } from "@/hooks/useInboxCounts";
import { authService } from "@/api";
import { toast } from "@/components/ui/sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/admin" },
  { label: "Blogs", icon: FileText, path: "/admin/blogs" },
  { label: "Lessons", icon: BookOpen, path: "/admin/learning" },
  { label: "Courses", icon: GraduationCap, path: "/admin/courses" },
  { label: "Events", icon: Calendar, path: "/admin/events" },
  { label: "Products", icon: ShoppingBag, path: "/admin/products" },
  { label: "Orders", icon: Package, path: "/admin/orders" },
  { label: "Enrolments", icon: Inbox, path: "/admin/enrolments" },
  { label: "Messages", icon: Mail, path: "/admin/messages" },
  { label: "Media", icon: Image, path: "/admin/media" },
  { label: "Settings", icon: Settings, path: "/admin/settings" },
];

const AdminSidebar = () => {
  const location = useLocation();
  const { collapsed, toggle, isMobile, mobileOpen, setMobileOpen } = useSidebarState();
  const inbox = useInboxCounts();
  const newItems: Record<string, number> = {
    "/admin/enrolments": inbox.enrolments,
    "/admin/orders": inbox.orders,
    "/admin/messages": inbox.messages,
  };
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await authService.logout();
      toast.success("Logged out successfully.");
      setTimeout(() => {
        window.location.href = "/admin";
      }, 300);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-card border-r border-border flex flex-col z-40 transition-all duration-300 ${
        isMobile
          ? `w-72 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`
          : collapsed
            ? "w-16"
            : "w-56"
      }`}
    >
      {/* Logo + Toggle */}
      <div className="px-3 py-3 border-b border-border flex items-center justify-between gap-2">
        {!collapsed && (
          <Link to="/admin" className="flex flex-col gap-1 min-w-0">
            <span className="font-heading text-lg leading-none font-bold text-foreground truncate">
              Bhaktigurukul
            </span>
            <span className="text-xs text-muted-foreground font-body leading-none">
              Admin
            </span>
          </Link>
        )}
        <button
          onClick={isMobile ? () => setMobileOpen(false) : toggle}
          className={`p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors ${
            collapsed ? "mx-auto" : ""
          }`}
          title={isMobile ? "Close sidebar" : collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isMobile ? (
            <PanelLeftClose className="w-4 h-4" />
          ) : collapsed ? (
            <PanelLeft className="w-4 h-4" />
          ) : (
            <PanelLeftClose className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== "/admin" && location.pathname.startsWith(`${item.path}/`));
          const count = newItems[item.path] ?? 0;
          return (
            <Link
              key={item.label}
              to={item.path}
              title={collapsed ? (count ? `${item.label} (${count} new)` : item.label) : undefined}
              className={`relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-body transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              } ${collapsed ? "justify-center px-0" : ""}`}
              onClick={() => {
                if (isMobile) setMobileOpen(false);
              }}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              {!collapsed && item.label}
              {count > 0 && (
                <span
                  className={`flex items-center justify-center rounded-full bg-destructive text-destructive-foreground font-bold ${
                    collapsed ? "absolute top-1 right-1 h-2 w-2" : "ml-auto h-5 min-w-5 px-1.5 text-[11px]"
                  }`}
                >
                  {collapsed ? <span className="sr-only">{count} new</span> : count}
                </span>
              )}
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
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <button
              type="button"
              disabled={isLoggingOut}
              title={collapsed ? "Logout" : undefined}
              className={`flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors ${
                collapsed ? "justify-center" : ""
              }`}
            >
              <LogOut className="w-4 h-4 shrink-0" />
              {!collapsed && (isLoggingOut ? "Logging out..." : "Logout")}
            </button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm Logout</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to logout from the admin panel?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isLoggingOut}>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleLogout} disabled={isLoggingOut}>
                {isLoggingOut ? "Logging out..." : "Logout"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </aside>
  );
};

export default AdminSidebar;
