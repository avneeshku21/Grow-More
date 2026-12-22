/**
 * FAQAccordion.jsx
 * What: Collapsible question-answer accordion component.
 * Why:  Used on the FAQ page and the Home page FAQ section to present
 *       Q&A in an accessible, space-efficient way.
 * Where: src/components/common/FAQAccordion.jsx
 * Props:
 *   - items {Array} — array of { id, question, answer } objects
 */

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

function FAQAccordion({ items }) {
  // Track which item is currently open (null = all closed)
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <div className="divide-y divide-neutral-200 border border-neutral-200 rounded-lg overflow-hidden">
      {items.map((item) => {
        const isOpen = openId === item.id;

        return (
          <div key={item.id}>
            <button
              onClick={() => toggle(item.id)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-neutral-50 transition-colors"
              aria-expanded={isOpen}
            >
              <span className="text-sm font-medium text-neutral-800">
                {item.question}
              </span>
              <ChevronDown
                size={16}
                className={`shrink-0 text-neutral-400 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Answer panel */}
            {isOpen && (
              <div className="px-5 pb-5 pt-1">
                <p className="text-sm text-neutral-600 leading-relaxed">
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

export default FAQAccordion;
