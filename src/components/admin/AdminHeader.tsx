import { Search, Bell, Menu } from "lucide-react";
import { Input } from "@/components/ui/input";
import adminAvatar from "@/assets/admin-avatar.jpg";
import { useSidebarState } from "./AdminSidebarContext";

const AdminHeader = () => {
  const { isMobile, setMobileOpen } = useSidebarState();

  return (
    <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-md border-b border-border px-3 md:px-6 py-3 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 flex-1 min-w-0">
        {isMobile && (
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-lg hover:bg-secondary transition-colors"
            aria-label="Open sidebar"
          >
            <Menu className="w-5 h-5 text-muted-foreground" />
          </button>
        )}
        <div className="relative w-full md:w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search..."
          className="pl-9 h-9 bg-background border-border text-sm"
        />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <button className="relative p-2 rounded-lg hover:bg-secondary transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-1 right-1 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
            9
          </span>
        </button>
        <button className="flex items-center gap-2">
          <img src={adminAvatar} alt="Admin" className="w-8 h-8 rounded-full object-cover border-2 border-primary/30" />
        </button>
      </div>
    </header>
  );
};

export default AdminHeader;
