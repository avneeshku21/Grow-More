/**
 * SearchBar.jsx
 * What: Controlled search input with a search icon button.
 * Why:  Reused on the Programmes page and anywhere search is needed.
 * Where: src/components/common/SearchBar.jsx
 * Props:
 *   - value       {string}   — current search text (controlled)
 *   - onChange    {function} — called when input changes
 *   - placeholder {string}   — input placeholder text
 */

import { Search } from 'lucide-react';

function SearchBar({ value, onChange, placeholder = 'Search...' }) {
  return (
    <div className="relative w-full">
      <Search
        size={16}
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-field pl-10"
      />
    </div>
  );
}

export default SearchBar;
