/**
 * StatCard.jsx — Single KPI card for the dashboard.
 * Props: title, value, subtitle, icon (Lucide component), trend (optional)
 */
export default function StatCard({ title, value, subtitle, icon: Icon, accentColor = "var(--primary)" }) {
  return (
    <div
      className="rounded-[16px] border p-5 flex flex-col gap-4"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium mb-1" style={{ color: "var(--text-muted)" }}>{title}</p>
          <p className="font-heading font-bold text-3xl text-white leading-none">{value}</p>
        </div>
        {Icon && (
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: accentColor + "22" }}
          >
            <Icon size={20} style={{ color: accentColor }} />
          </div>
        )}
      </div>
      {subtitle && (
        <p className="text-xs" style={{ color: "var(--text-muted)" }}>{subtitle}</p>
      )}
    </div>
  );
}
