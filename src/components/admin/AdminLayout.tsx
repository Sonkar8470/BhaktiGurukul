import { ReactNode } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import { AdminSidebarProvider, useSidebarState } from "./AdminSidebarContext";

const AdminLayoutInner = ({ children }: { children: ReactNode }) => {
  const { collapsed, isMobile, mobileOpen, setMobileOpen } = useSidebarState();
  return (
    <div className="min-h-screen bg-background flex relative">
      {isMobile && mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-black/35"
          onClick={() => setMobileOpen(false)}
          aria-label="Close sidebar overlay"
        />
      )}
      <AdminSidebar />
      <div className={`flex-1 min-w-0 transition-all duration-300 ${isMobile ? "" : collapsed ? "ml-16" : "ml-56"}`}>
        <AdminHeader />
        {children}
      </div>
    </div>
  );
};

const AdminLayout = ({ children }: { children: ReactNode }) => (
  <AdminSidebarProvider>
    <AdminLayoutInner>{children}</AdminLayoutInner>
  </AdminSidebarProvider>
);

export default AdminLayout;
