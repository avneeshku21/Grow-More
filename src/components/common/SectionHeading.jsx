/**
 * SectionHeading.jsx
 * Props: title, subtitle, centered
 * Large headings use --accent; body uses --text-muted.
 */
export default function SectionHeading({ title, subtitle, centered = false }) {
  return (
    <div className={`mb-10 ${centered ? "text-center" : ""}`}>
      <h2
        className="font-heading font-semibold text-3xl sm:text-4xl tracking-tight leading-tight mb-3"
        style={{ color: "var(--accent)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base leading-relaxed max-w-2xl ${centered ? "mx-auto" : ""}`}
          style={{ color: "var(--text-muted)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
