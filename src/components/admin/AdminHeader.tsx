import { Search, Bell } from "lucide-react";
import { Input } from "@/components/ui/input";
import adminAvatar from "@/assets/admin-avatar.jpg";

const AdminHeader = () => {
  return (
    <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-md border-b border-border px-3 sm:px-6 py-3 flex items-center justify-between gap-3">
      <div className="relative flex-1 max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search..."
          className="pl-9 h-9 bg-background border-border text-sm"
        />
      </div>

      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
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
