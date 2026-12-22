/**
 * FAQAccordion.jsx — dark expandable Q&A accordion.
 * Props: items [{id, question, answer}]
 */
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQAccordion({ items }) {
  const [openId, setOpenId] = useState(null);

  return (
    <div
      className="rounded-[16px] overflow-hidden border"
      style={{ borderColor: "var(--border)" }}
    >
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            style={{ borderBottom: "1px solid var(--border)" }}
            className="last:border-b-0"
          >
            <button
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left transition-colors"
              style={{ background: isOpen ? "rgba(123,108,246,0.06)" : "var(--surface)" }}
              onMouseEnter={(e) => { if (!isOpen) e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
              onMouseLeave={(e) => { if (!isOpen) e.currentTarget.style.background = "var(--surface)"; }}
              aria-expanded={isOpen}
            >
              <span className="text-sm font-medium text-white">{item.question}</span>
              <ChevronDown
                size={15}
                className={`shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                style={{ color: isOpen ? "var(--accent)" : "var(--text-muted)" }}
              />
            </button>

            {isOpen && (
              <div
                className="px-5 pb-5 pt-1"
                style={{ background: "rgba(123,108,246,0.04)" }}
              >
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  {item.answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
