import blogMeditation from "@/assets/blog-meditation-sunset.jpg";
import blogMountain from "@/assets/blog-mountain-contemplation.jpg";
import blogStress from "@/assets/blog-stress-management.jpg";
import blogLotus from "@/assets/blog-karma-lotus.jpg";
import blogDharma from "@/assets/blog-dharma-path.jpg";
import blogGratitude from "@/assets/blog-gratitude-journal.jpg";

const mediaImages = [
  blogMeditation,
  blogMountain,
  blogStress,
  blogLotus,
  blogDharma,
  blogGratitude,
];

const AdminMediaLibrary = () => {
  return (
    <div className="bg-card rounded-xl border border-border shadow-soft">
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <h2 className="text-lg font-heading font-semibold text-foreground">Media Library</h2>
        <button className="text-sm text-primary hover:underline font-body flex items-center gap-1">
          View All <span>›</span>
        </button>
      </div>
      <div className="p-4 grid grid-cols-3 gap-2">
        {mediaImages.map((img, i) => (
          <div key={i} className="aspect-square rounded-lg overflow-hidden cursor-pointer group">
            <img
              src={img}
              alt={`Media ${i + 1}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminMediaLibrary;
