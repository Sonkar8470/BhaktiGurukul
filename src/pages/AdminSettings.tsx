import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useQuery } from "@tanstack/react-query";
import { authService } from "@/api/services/auth.service";
import { settingsPublicApi } from "@/api/index";

const AdminSettings = () => {
  const { data: me } = useQuery({
    queryKey: ["auth", "me"],
    queryFn: () => authService.me(),
  });

  const { data: sitePublic } = useQuery({
    queryKey: ["settings", "public"],
    queryFn: () => settingsPublicApi.getPublic(),
  });

  const [name, setName] = useState(me?.name ?? "");
  const [email, setEmail] = useState(me?.email ?? "");
  const [notify, setNotify] = useState(true);

  useEffect(() => {
    if (me) {
      setName(me.name);
      setEmail(me.email);
    }
  }, [me]);

  return (
    <AdminLayout>
      <main className="p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-heading font-bold text-foreground">Settings</h1>
          <p className="text-sm text-muted-foreground font-body mt-1">
            Account from auth session (`/auth/me`) and publicly exposed site keys.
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
                readOnly={false}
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
            <Button size="sm" type="button" variant="outline" disabled>
              Profile updates hook to API later — read-only reflection of session below.
            </Button>
          </div>
          {me && (
            <pre className="text-xs bg-muted/50 rounded-lg p-3 overflow-auto max-h-40 font-body text-muted-foreground">
              {JSON.stringify({ role: me.role, mobile: me.mobile, email_verified: me.email_verified }, null, 2)}
            </pre>
          )}
        </section>

        <section className="bg-card rounded-xl border border-border p-5 space-y-4">
          <h2 className="text-lg font-heading font-semibold text-foreground">Public site keys</h2>
          <pre className="text-xs bg-muted/50 rounded-lg p-3 overflow-auto max-h-48 font-body text-muted-foreground">
            {JSON.stringify(sitePublic ?? {}, null, 2)}
          </pre>
        </section>

        <section className="bg-card rounded-xl border border-border p-5 space-y-4">
          <h2 className="text-lg font-heading font-semibold text-foreground">Notifications</h2>
          <div className="flex items-center justify-between rounded-lg border border-border px-4 py-3">
            <div>
              <p className="text-sm font-medium text-foreground">Email Alerts</p>
              <p className="text-xs text-muted-foreground">Client-side preference only.</p>
            </div>
            <Switch checked={notify} onCheckedChange={setNotify} />
          </div>
        </section>
      </main>
    </AdminLayout>
  );
};

export default AdminSettings;
