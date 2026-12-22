/**
 * PageHeader.jsx — inner-page hero banner.
 * Props: title, subtitle, breadcrumb
 */
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PageHeader({ title, subtitle, breadcrumb }) {
  return (
    <section
      className="py-14 border-b"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <div className="section-container">
        {breadcrumb && (
          <nav className="flex items-center gap-1.5 text-xs mb-5" style={{ color: "var(--text-muted)" }}>
            <Link
              to="/"
              className="transition-colors hover:text-white"
              style={{ color: "var(--text-muted)" }}
            >
              Home
            </Link>
            <ChevronRight size={12} />
            <span className="text-white">{breadcrumb}</span>
          </nav>
        )}

        <h1
          className="font-heading font-semibold text-3xl sm:text-[42px] leading-tight tracking-tight mb-3"
          style={{ color: "var(--accent)" }}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className="text-base leading-relaxed max-w-2xl"
            style={{ color: "var(--text-muted)" }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
