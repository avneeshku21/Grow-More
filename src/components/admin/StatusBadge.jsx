/**
 * StatusBadge.jsx — Coloured pill for status labels.
 * Props: status {string}
 */
const STATUS_STYLES = {
  Active:       { bg: "rgba(34,197,94,0.12)",   color: "#22C55E" },
  Completed:    { bg: "rgba(34,197,94,0.12)",   color: "#22C55E" },
  Approved:     { bg: "rgba(34,197,94,0.12)",   color: "#22C55E" },
  Successful:   { bg: "rgba(34,197,94,0.12)",   color: "#22C55E" },
  Pending:      { bg: "rgba(245,158,11,0.12)",  color: "#F59E0B" },
  "Under Review":{ bg: "rgba(6,182,212,0.12)",  color: "#06B6D4" },
  Upcoming:     { bg: "rgba(6,182,212,0.12)",   color: "#06B6D4" },
  Suspended:    { bg: "rgba(248,113,113,0.12)", color: "#F87171" },
  Rejected:     { bg: "rgba(248,113,113,0.12)", color: "#F87171" },
  Failed:       { bg: "rgba(248,113,113,0.12)", color: "#F87171" },
  Refunded:     { bg: "rgba(160,160,172,0.12)", color: "#A0A0AC" },
  "In Progress":{ bg: "rgba(123,108,246,0.12)", color: "#7B6CF6" },
};

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || { bg: "rgba(160,160,172,0.1)", color: "#A0A0AC" };
  return (
    <span
      className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap"
      style={{ background: style.bg, color: style.color }}
    >
      {status}
    </span>
  );
}
