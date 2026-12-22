/**
 * ProgrammeCard.jsx
 * What: Reusable card component for displaying a single programme summary.
 * Why:  Ensures all programme listings look consistent; avoids duplicating
 *       card markup across pages.
 * Where: src/components/common/ProgrammeCard.jsx
 * Props:
 *   - programme {object} — a programme object from src/data/programmes.js
 */

import { Link } from 'react-router-dom';
import { Clock, Users, Tag, ArrowRight } from 'lucide-react';

function ProgrammeCard({ programme }) {
  const { id, title, category, duration, fee, shortDescription, skills } = programme;

  return (
    <div className="bg-white border border-neutral-200 rounded-lg p-6 flex flex-col gap-4 hover:shadow-md hover:border-blue-200 transition-all duration-200">
      {/* Category tag */}
      <span className="inline-block self-start px-2.5 py-0.5 bg-blue-50 text-blue-700 text-xs font-medium rounded-full">
        {category}
      </span>

      {/* Title and description */}
      <div>
        <h3 className="text-base font-semibold text-neutral-800 leading-snug mb-2">
          {title}
        </h3>
        <p className="text-sm text-neutral-500 leading-relaxed line-clamp-2">
          {shortDescription}
        </p>
      </div>

      {/* Meta info */}
      <div className="flex flex-wrap gap-4 text-xs text-neutral-500">
        <span className="flex items-center gap-1.5">
          <Clock size={13} className="text-neutral-400" />
          {duration}
        </span>
        <span className="flex items-center gap-1.5">
          <Tag size={13} className="text-neutral-400" />
          {fee}
        </span>
      </div>

      {/* Top 3 skills */}
      <div className="flex flex-wrap gap-1.5">
        {skills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="px-2 py-0.5 bg-neutral-100 text-neutral-600 text-xs rounded"
          >
            {skill}
          </span>
        ))}
        {skills.length > 3 && (
          <span className="px-2 py-0.5 bg-neutral-100 text-neutral-500 text-xs rounded">
            +{skills.length - 3} more
          </span>
        )}
      </div>

      {/* CTA */}
      <div className="mt-auto pt-2">
        <Link
          to={`/programmes/${id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 transition-colors"
        >
          View Programme <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}

export default ProgrammeCard;
