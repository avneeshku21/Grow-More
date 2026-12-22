/**
 * CategoryFilter.jsx — dark pill filter row.
 */
export default function CategoryFilter({ categories, active, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className="px-4 py-1.5 text-sm rounded-full border transition-all duration-150"
          style={
            active === cat
              ? { background: "var(--primary)", borderColor: "var(--primary)", color: "#fff" }
              : { background: "transparent", borderColor: "var(--border)", color: "var(--text-muted)" }
          }
          onMouseEnter={(e) => {
            if (active !== cat) {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.color       = "var(--accent)";
            }
          }}
          onMouseLeave={(e) => {
            if (active !== cat) {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.color       = "var(--text-muted)";
            }
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
