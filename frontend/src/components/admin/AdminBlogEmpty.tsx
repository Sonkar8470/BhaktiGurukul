import { Button } from "@/components/ui/button";
import emptyIllustration from "@/assets/admin-empty-blogs.png";

const AdminBlogEmpty = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 space-y-5">
      <img
        src={emptyIllustration}
        alt="No blogs yet"
        className="w-48 h-48 object-contain"
      />
      <h2 className="text-xl font-heading font-semibold text-foreground">
        No blogs yet
      </h2>
      <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-body">
        Create your first blog
      </Button>
    </div>
  );
};

export default AdminBlogEmpty;
