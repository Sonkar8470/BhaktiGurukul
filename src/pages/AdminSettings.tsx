import { useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const AdminSettings = () => {
  const [name, setName] = useState("Admin User");
  const [email, setEmail] = useState("admin@vrajesh.com");
  const [notify, setNotify] = useState(true);

  return (
    <AdminLayout>
      <main className="p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">Settings</h1>
          <p className="text-sm text-muted-foreground font-body mt-1">
            Basic admin preferences and account details.
          </p>
        </div>

        <section className="bg-card rounded-xl border border-border p-5 space-y-4">
          <h2 className="text-lg font-heading font-semibold text-foreground">Profile</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="admin-name">Name</Label>
              <Input
                id="admin-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Admin name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-email">Email</Label>
              <Input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
              />
            </div>
          </div>
          <div className="pt-1">
            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Save Profile
            </Button>
          </div>
        </section>

        <section className="bg-card rounded-xl border border-border p-5 space-y-4">
          <h2 className="text-lg font-heading font-semibold text-foreground">Notifications</h2>
          <div className="flex items-center justify-between rounded-lg border border-border px-4 py-3">
            <div>
              <p className="text-sm font-medium text-foreground">Email Alerts</p>
              <p className="text-xs text-muted-foreground">Receive update alerts on email</p>
            </div>
            <Switch checked={notify} onCheckedChange={setNotify} />
          </div>
        </section>

        <section className="bg-card rounded-xl border border-border p-5">
          <h2 className="text-lg font-heading font-semibold text-foreground mb-2">Advanced</h2>
          <p className="text-sm text-muted-foreground">
            More settings will be added here in upcoming updates.
          </p>
        </section>
      </main>
    </AdminLayout>
  );
};

export default AdminSettings;
