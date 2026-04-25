"use client";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const visiblePages = pages.slice(0, 3);
  const hasMore = totalPages > 3;

  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };
  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <nav
      aria-label="صفحه‌بندی محصولات"
      className="flex items-center justify-center gap-2 mt-10"
    >
      {/* Next (RTL: right arrow = forward) */}
      <button
        onClick={handlePrev}
        disabled={currentPage === 1}
        aria-label="صفحه قبل"
        className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:border-solar-500/50 hover:text-solar-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
      >
        <span className="material-symbols-outlined text-xl" aria-hidden="true">
          chevron_right
        </span>
      </button>

      {/* Page numbers */}
      {visiblePages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          aria-label={`صفحه ${page}`}
          aria-current={currentPage === page ? "page" : undefined}
          className={`w-9 h-9 rounded-lg text-sm font-semibold transition-all duration-200 ${
            currentPage === page
              ? "bg-solar-500 text-brand-dark shadow-lg shadow-solar-500/30"
              : "border border-white/10 text-slate-400 hover:border-solar-500/50 hover:text-solar-400"
          }`}
        >
          {page}
        </button>
      ))}

      {/* Ellipsis */}
      {hasMore && (
        <span className="text-slate-500 px-1" aria-hidden="true">
          ...
        </span>
      )}

      {/* Last page if not in visible */}
      {hasMore && (
        <button
          onClick={() => onPageChange(totalPages)}
          aria-label={`صفحه ${totalPages}`}
          aria-current={currentPage === totalPages ? "page" : undefined}
          className={`w-9 h-9 rounded-lg text-sm font-semibold transition-all duration-200 ${
            currentPage === totalPages
              ? "bg-solar-500 text-brand-dark shadow-lg shadow-solar-500/30"
              : "border border-white/10 text-slate-400 hover:border-solar-500/50 hover:text-solar-400"
          }`}
        >
          {totalPages}
        </button>
      )}

      {/* Prev (RTL: left arrow = back) */}
      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        aria-label="صفحه بعد"
        className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:border-solar-500/50 hover:text-solar-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
      >
        <span className="material-symbols-outlined text-xl" aria-hidden="true">
          chevron_left
        </span>
      </button>
    </nav>
  );
}
