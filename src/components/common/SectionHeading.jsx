/**
 * SectionHeading.jsx
 * What: Reusable section title + subtitle block.
 * Why:  Keeps heading styles consistent across all pages
 *       without repeating the same markup.
 * Where: src/components/common/SectionHeading.jsx
 * Props:
 *   - title   {string}  — main heading text (required)
 *   - subtitle{string}  — supporting description (optional)
 *   - centered{boolean} — center-align text (default: false)
 */

function SectionHeading({ title, subtitle, centered = false }) {
  return (
    <div className={`mb-10 ${centered ? 'text-center' : ''}`}>
      <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-800 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-neutral-500 text-base leading-relaxed max-w-2xl ${centered ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
