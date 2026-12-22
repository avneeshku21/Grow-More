/**
 * Pagination.jsx — Page navigation controls.
 * Props: currentPage, totalPages, onPageChange
 */
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-between gap-4 mt-5">
      <p className="text-xs" style={{ color: "var(--text-muted)" }}>
        Page {currentPage} of {totalPages}
      </p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="w-8 h-8 flex items-center justify-center rounded-lg border transition-colors disabled:opacity-30"
          style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
        >
          <ChevronLeft size={15} />
        </button>

        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className="w-8 h-8 flex items-center justify-center rounded-lg border text-xs font-medium transition-all"
            style={
              p === currentPage
                ? { background: "var(--primary)", borderColor: "var(--primary)", color: "#fff" }
                : { borderColor: "var(--border)", color: "var(--text-muted)" }
            }
          >
            {p}
          </button>
        ))}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="w-8 h-8 flex items-center justify-center rounded-lg border transition-colors disabled:opacity-30"
          style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
}
