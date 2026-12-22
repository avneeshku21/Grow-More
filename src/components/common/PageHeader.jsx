/**
 * PageHeader.jsx
 * What: Consistent hero banner shown at the top of inner pages.
 * Why:  Gives every non-home page a branded page title section
 *       without repeating markup.
 * Where: src/components/common/PageHeader.jsx
 * Props:
 *   - title    {string} — page title (required)
 *   - subtitle {string} — short description (optional)
 *   - breadcrumb {string} — label shown after "Home /" (optional)
 */

import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

function PageHeader({ title, subtitle, breadcrumb }) {
  return (
    <section className="bg-neutral-50 border-b border-neutral-200 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        {breadcrumb && (
          <nav className="flex items-center gap-1.5 text-sm text-neutral-500 mb-4">
            <Link to="/" className="hover:text-blue-700 transition-colors">Home</Link>
            <ChevronRight size={14} className="text-neutral-400" />
            <span className="text-neutral-700">{breadcrumb}</span>
          </nav>
        )}

        <h1 className="text-3xl sm:text-4xl font-semibold text-neutral-800 tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 text-neutral-500 text-base leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

export default PageHeader;
