/**
 * PoliciesDropdown.jsx
 * Dropdown panel rendered inside the Navbar for "Policies & Guidelines".
 * Uses an accordion pattern — one panel open at a time.
 * Fully responsive: wide panel on desktop, full-width on mobile.
 */

import { useState, useEffect, useRef } from "react";
import { ChevronDown, BookOpen } from "lucide-react";
import { POLICIES } from "../../data/policiesData";

/* ── Highlight badge variants ─────────────────────────────────────────── */
const BADGE_STYLES = {
  danger:  { bg: "rgba(239,68,68,0.15)",  text: "#FCA5A5", border: "rgba(239,68,68,0.3)" },
  warning: { bg: "rgba(245,158,11,0.15)", text: "#FCD34D", border: "rgba(245,158,11,0.3)" },
  info:    { bg: "rgba(99,102,241,0.15)", text: "#A5B4FC", border: "rgba(99,102,241,0.3)" },
  success: { bg: "rgba(16,185,129,0.15)", text: "#6EE7B7", border: "rgba(16,185,129,0.3)" },
};

function HighlightBadge({ label, variant = "info" }) {
  const s = BADGE_STYLES[variant];
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border"
      style={{ background: s.bg, color: s.text, borderColor: s.border }}
    >
      {label}
    </span>
  );
}

/* ── Single accordion item ────────────────────────────────────────────── */
function PolicyAccordion({ policy, isOpen, onToggle }) {
  const Icon = policy.icon;
  const contentRef = useRef(null);

  return (
    <div
      className="rounded-xl border overflow-hidden transition-all duration-200"
      style={{
        borderColor: isOpen ? `${policy.iconColor}40` : "var(--border)",
        background:  isOpen ? `${policy.iconColor}08` : "transparent",
      }}
    >
      {/* ── Accordion header ── */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 px-4 py-3.5 text-left"
        aria-expanded={isOpen}
      >
        {/* Icon bubble */}
        <span
          className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-lg"
          style={{ background: `${policy.iconColor}20` }}
        >
          <Icon size={16} style={{ color: policy.iconColor }} />
        </span>

        {/* Title */}
        <span className="flex-1 text-sm font-semibold text-white leading-snug">
          {policy.title}
        </span>

        {/* Chevron */}
        <ChevronDown
          size={15}
          className="flex-shrink-0 transition-transform duration-300"
          style={{
            color:     isOpen ? policy.iconColor : "var(--text-muted)",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </button>

      {/* ── Accordion body — CSS-driven smooth height animation ── */}
      <div
        ref={contentRef}
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{
          maxHeight: isOpen
            ? (contentRef.current?.scrollHeight ?? 1000) + "px"
            : "0px",
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div className="px-4 pb-4 pt-1">
          {/* Key highlight badges */}
          {policy.keyHighlights?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-3">
              {policy.keyHighlights.map((h) => (
                <HighlightBadge key={h.label} label={h.label} variant={h.variant} />
              ))}
            </div>
          )}

          {/* Policy points */}
          <ul className="space-y-2">
            {policy.points.map((point, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {/* Dot bullet */}
                <span
                  className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full"
                  style={{ background: `${policy.iconColor}80` }}
                />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ── Main dropdown panel ─────────────────────────────────────────────── */
export default function PoliciesDropdown({ onClose, mobile = false }) {
  const [openId, setOpenId] = useState(null);
  const panelRef = useRef(null);

  /* Close on outside click — desktop only */
  useEffect(() => {
    if (mobile) return;
    function handleOutside(e) {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        onClose?.();
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [onClose, mobile]);

  function togglePanel(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div
      ref={panelRef}
      className={
        mobile
          ? "w-full rounded-[16px] border overflow-hidden"
          : "absolute top-full right-0 mt-2 w-[480px] max-w-[calc(100vw-2rem)] rounded-[16px] border shadow-2xl overflow-hidden z-50"
      }
      style={{ background: "#1A1A2E", borderColor: "var(--border)" }}
    >
      {/* ── Header ── */}
      <div
        className="px-5 py-4 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-2.5 mb-1">
          <span
            className="flex items-center justify-center w-7 h-7 rounded-lg"
            style={{ background: "rgba(85,65,248,0.2)" }}
          >
            <BookOpen size={14} style={{ color: "var(--accent)" }} />
          </span>
          <h3 className="text-sm font-semibold text-white">
            Important Policies &amp; Student Guidelines
          </h3>
        </div>
        <p className="text-xs leading-relaxed pl-9" style={{ color: "var(--text-muted)" }}>
          Please review our admission, attendance, refund, and certification policies before enrolling.
        </p>
      </div>

      {/* ── Accordion list ── */}
      <div className="p-3 space-y-2 max-h-[70vh] overflow-y-auto">
        {POLICIES.map((policy) => (
          <PolicyAccordion
            key={policy.id}
            policy={policy}
            isOpen={openId === policy.id}
            onToggle={() => togglePanel(policy.id)}
          />
        ))}
      </div>
    </div>
  );
}
