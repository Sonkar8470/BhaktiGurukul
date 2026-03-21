import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import AdminStats from "@/components/admin/AdminStats";
import AdminActivity from "@/components/admin/AdminActivity";
import AdminBlogsTable from "@/components/admin/AdminBlogsTable";
import AdminMediaLibrary from "@/components/admin/AdminMediaLibrary";

const Admin = () => {
  return (
    <div className="min-h-screen bg-background flex">
      <AdminSidebar />

      <div className="flex-1 ml-56">
        <AdminHeader />

        <main className="p-6 space-y-6">
          {/* Welcome */}
          <div>
            <h1 className="text-3xl font-heading font-bold text-foreground">Welcome Back, Admin!</h1>
          </div>

          {/* Stats */}
          <AdminStats />

          {/* Activity */}
          <AdminActivity />

          {/* Bottom grid: Blogs + Media */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3">
              <AdminBlogsTable />
            </div>
            <div className="lg:col-span-2">
              <AdminMediaLibrary />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Admin;
