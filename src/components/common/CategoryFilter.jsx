/**
 * CategoryFilter.jsx
 * What: Row of filter buttons for categories.
 * Why:  Used on the Programmes page to let users filter by category.
 * Where: src/components/common/CategoryFilter.jsx
 * Props:
 *   - categories  {Array}    — list of category strings
 *   - active      {string}   — currently selected category
 *   - onSelect    {function} — called with the selected category string
 */

function CategoryFilter({ categories, active, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-3.5 py-1.5 text-sm rounded-full border transition-colors duration-150 ${
            active === cat
              ? 'bg-blue-700 text-white border-blue-700'
              : 'bg-white text-neutral-600 border-neutral-300 hover:border-blue-400 hover:text-blue-700'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
