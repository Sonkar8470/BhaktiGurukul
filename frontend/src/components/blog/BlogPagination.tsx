import { ChevronRight } from "lucide-react";

interface BlogPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const BlogPagination = ({ currentPage, totalPages, onPageChange }: BlogPaginationProps) => {
  const visiblePages = Array.from({ length: Math.min(3, totalPages) }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-2 py-12 border-t border-border/50">
      <span className="font-body text-sm text-muted-foreground mr-3">
        Page {currentPage} of {totalPages}
      </span>
      {visiblePages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`font-body text-sm w-9 h-9 rounded-lg transition-all duration-150 active:scale-[0.95] ${
            page === currentPage
              ? "bg-primary text-primary-foreground shadow-soft"
              : "bg-card text-foreground border border-border hover:bg-secondary"
          }`}
        >
          {page}
        </button>
      ))}
      {totalPages > 3 && (
        <span className="font-body text-sm text-muted-foreground px-1">…</span>
      )}
      {currentPage < totalPages && (
        <button
          onClick={() => onPageChange(currentPage + 1)}
          className="font-body text-sm flex items-center gap-1 px-3 h-9 rounded-lg bg-card border border-border text-foreground hover:bg-secondary transition-all duration-150 active:scale-[0.95]"
        >
          Next <ChevronRight size={14} />
        </button>
      )}
    </div>
  );
};

export default BlogPagination;
