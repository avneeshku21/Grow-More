/**
 * Programmes.jsx
 * What: Lists all internship programmes with search and category filter.
 * Where: src/pages/public/Programmes.jsx
 */

import { useState } from 'react';
import PageHeader      from '../../components/common/PageHeader';
import SectionHeading  from '../../components/common/SectionHeading';
import ProgrammeCard   from '../../components/common/ProgrammeCard';
import SearchBar       from '../../components/common/SearchBar';
import CategoryFilter  from '../../components/common/CategoryFilter';
import { programmes, CATEGORIES } from '../../data/programmes';

function Programmes() {
  const [search,   setSearch]   = useState('');
  const [category, setCategory] = useState('All');

  // Filter logic: match search text AND selected category
  const filtered = programmes.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.shortDescription.toLowerCase().includes(search.toLowerCase()) ||
      p.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));

    const matchesCategory = category === 'All' || p.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <PageHeader
        title="Internship Programmes"
        subtitle="Explore our range of structured internship programmes across technology, business, design, and more."
        breadcrumb="Internship Programmes"
      />

      <section className="section-padding bg-white">
        <div className="section-container">
          {/* Search and filter bar */}
          <div className="flex flex-col gap-4 mb-8">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search by programme name or skill..."
            />
            <CategoryFilter
              categories={CATEGORIES}
              active={category}
              onSelect={setCategory}
            />
          </div>

          {/* Results count */}
          <p className="text-sm text-neutral-500 mb-6">
            {filtered.length === 0
              ? 'No programmes found.'
              : `Showing ${filtered.length} programme${filtered.length !== 1 ? 's' : ''}`}
          </p>

          {/* Programme grid */}
          {filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((prog) => (
                <ProgrammeCard key={prog.id} programme={prog} />
              ))}
            </div>
          ) : (
            /* Empty state */
            <div className="text-center py-16">
              <p className="text-neutral-400 text-sm mb-2">No programmes match your search.</p>
              <button
                onClick={() => { setSearch(''); setCategory('All'); }}
                className="btn-secondary text-sm"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-neutral-50 border-t border-neutral-200 py-12">
        <div className="section-container text-center">
          <SectionHeading
            title="Not sure which programme to choose?"
            subtitle="Contact us and our team will help you find the right programme for your goals and background."
            centered
          />
          <a href="/contact" className="btn-primary">Get in Touch</a>
        </div>
      </section>
    </>
  );
}

export default Programmes;
