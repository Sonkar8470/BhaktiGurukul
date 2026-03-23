import { ReactNode } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import { AdminSidebarProvider, useSidebarState } from "./AdminSidebarContext";

const AdminLayoutInner = ({ children }: { children: ReactNode }) => {
  const { collapsed } = useSidebarState();
  return (
    <div className="min-h-screen bg-background flex">
      <AdminSidebar />
      <div className={`flex-1 transition-all duration-300 ${collapsed ? "ml-16" : "ml-56"}`}>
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
