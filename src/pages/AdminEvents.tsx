import { Wrench } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";

const AdminEvents = () => {
  return (
    <AdminLayout>
      <main className="p-6">
        <div className="bg-card rounded-xl border border-border p-8 md:p-12 text-center max-w-2xl mx-auto">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Wrench className="w-7 h-7 text-primary" />
          </div>
          <h1 className="text-2xl font-heading font-bold text-foreground mb-2">Events Module</h1>
          <p className="text-base font-body text-muted-foreground">
            This section is currently under maintenance.
          </p>
        </div>
      </main>
    </AdminLayout>
  );
};

export default AdminEvents;
