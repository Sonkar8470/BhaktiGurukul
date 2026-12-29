import { ChevronRight } from "lucide-react";

interface BlogPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const BlogPagination = ({ currentPage, totalPages, onPageChange }: BlogPaginationProps) => {
  if (totalPages <= 1) return null;

  // Up to three page numbers, always including the current one.
  const firstPage = Math.max(1, Math.min(currentPage - 1, totalPages - 2));
  const visiblePages = Array.from({ length: Math.min(3, totalPages) }, (_, i) => firstPage + i);

  return (
    <div className="flex items-center justify-center gap-2 py-12 border-t border-border">
      <span className="font-body text-sm text-muted-foreground mr-3">
        Page {currentPage} of {totalPages}
      </span>
      {visiblePages.map((page) => (
        <button
          key={page}
          type="button"
          aria-current={page === currentPage ? "page" : undefined}
          onClick={() => onPageChange(page)}
          className={`font-body text-sm w-11 h-11 rounded-[5px] transition-all duration-150 active:scale-[0.95] ${
            page === currentPage
              ? "bg-primary text-primary-foreground shadow-soft"
              : "bg-card text-primary border border-saffron hover:bg-secondary"
          }`}
        >
          {page}
        </button>
      ))}
      {firstPage + 2 < totalPages && (
        <span className="font-body text-sm text-muted-foreground px-1">…</span>
      )}
      {currentPage < totalPages && (
        <button
          onClick={() => onPageChange(currentPage + 1)}
          className="font-body text-sm flex items-center gap-1 px-3 h-11 rounded-[5px] bg-card border border-saffron text-primary hover:bg-secondary transition-all duration-150 active:scale-[0.95]"
        >
          Next <ChevronRight size={14} />
        </button>
      )}
    </div>
  );
};

export default BlogPagination;
