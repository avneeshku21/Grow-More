/**
 * ProgrammeCard.jsx — dark surface card for programme listings.
 */
import { Link } from "react-router-dom";
import { Clock, Tag, ArrowRight } from "lucide-react";

export default function ProgrammeCard({ programme }) {
  const { id, title, category, duration, fee, shortDescription, skills } = programme;

  return (
    <div
      className="card flex flex-col gap-4 group cursor-pointer"
      style={{ transition: "border-color 0.2s, box-shadow 0.2s" }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(123,108,246,0.4)";
        e.currentTarget.style.boxShadow   = "0 0 24px rgba(85,65,248,0.08)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.boxShadow   = "none";
      }}
    >
      {/* Category badge */}
      <span
        className="inline-block self-start px-2.5 py-0.5 rounded-full text-xs font-medium"
        style={{ background: "rgba(123,108,246,0.15)", color: "var(--accent)" }}
      >
        {category}
      </span>

      {/* Title + description */}
      <div>
        <h3 className="font-heading font-semibold text-white text-base leading-snug mb-2">
          {title}
        </h3>
        <p className="text-sm leading-relaxed line-clamp-2" style={{ color: "var(--text-muted)" }}>
          {shortDescription}
        </p>
      </div>

      {/* Meta */}
      <div className="flex flex-wrap gap-4 text-xs" style={{ color: "var(--text-muted)" }}>
        <span className="flex items-center gap-1.5">
          <Clock size={12} style={{ color: "var(--accent)", flexShrink: 0 }} />
          {duration}
        </span>
        <span className="flex items-center gap-1.5">
          <Tag size={12} style={{ color: "var(--accent)", flexShrink: 0 }} />
          {fee}
        </span>
      </div>

      {/* Top 3 skills */}
      <div className="flex flex-wrap gap-1.5">
        {skills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="px-2 py-0.5 rounded text-xs"
            style={{ background: "rgba(255,255,255,0.05)", color: "var(--text-muted)" }}
          >
            {skill}
          </span>
        ))}
        {skills.length > 3 && (
          <span
            className="px-2 py-0.5 rounded text-xs"
            style={{ background: "rgba(255,255,255,0.03)", color: "var(--text-muted)" }}
          >
            +{skills.length - 3} more
          </span>
        )}
      </div>

      {/* CTA */}
      <div className="mt-auto pt-2">
        <Link
          to={`/programmes/${id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
          style={{ color: "var(--accent)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--accent)")}
        >
          View Programme <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}
