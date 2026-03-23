import AdminLayout from "@/components/admin/AdminLayout";
import AdminStats from "@/components/admin/AdminStats";
import AdminActivity from "@/components/admin/AdminActivity";
import AdminBlogsTable from "@/components/admin/AdminBlogsTable";
import AdminMediaLibrary from "@/components/admin/AdminMediaLibrary";

const Admin = () => {
  return (
    <AdminLayout>
      <main className="p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Welcome Back, Admin!</h1>
        </div>
        <AdminStats />
        <AdminActivity />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <AdminBlogsTable />
          </div>
          <div className="lg:col-span-2">
            <AdminMediaLibrary />
          </div>
        </div>
      </main>
    </AdminLayout>
  );
};

export default Admin;
