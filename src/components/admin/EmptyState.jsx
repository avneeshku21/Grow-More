/**
 * EmptyState.jsx — Shown when a list or table has no items.
 * Props: title, description, action (optional JSX)
 */
import { InboxIcon } from "lucide-react";

export default function EmptyState({ title = "Nothing here yet", description, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center px-4">
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center mb-1"
        style={{ background: "rgba(123,108,246,0.1)" }}
      >
        <InboxIcon size={24} style={{ color: "var(--accent)" }} />
      </div>
      <h3 className="font-heading font-semibold text-white text-sm">{title}</h3>
      {description && <p className="text-sm max-w-sm" style={{ color: "var(--text-muted)" }}>{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
