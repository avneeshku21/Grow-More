import { useState } from "react";
import PageHeader      from "../../components/common/PageHeader";
import SectionHeading  from "../../components/common/SectionHeading";
import ProgrammeCard   from "../../components/common/ProgrammeCard";
import SearchBar       from "../../components/common/SearchBar";
import CategoryFilter  from "../../components/common/CategoryFilter";
import { programmes, CATEGORIES } from "../../data/programmes";
import { Link } from "react-router-dom";

export default function Programmes() {
  const [search,   setSearch]   = useState("");
  const [category, setCategory] = useState("All");

  const filtered = programmes.filter((p) => {
    const q = search.toLowerCase();
    const matchSearch = p.title.toLowerCase().includes(q) || p.shortDescription.toLowerCase().includes(q) || p.skills.some((s) => s.toLowerCase().includes(q));
    return matchSearch && (category === "All" || p.category === category);
  });

  return (
    <>
      <PageHeader title="Internship Programmes" subtitle="Explore our range of structured internship programmes across technology, business, design, and more." breadcrumb="Internship Programmes" />

      <section className="section-padding" style={{ background: "var(--bg)" }}>
        <div className="section-container">
          <div className="flex flex-col gap-4 mb-8">
            <SearchBar value={search} onChange={setSearch} placeholder="Search by programme name or skill..." />
            <CategoryFilter categories={CATEGORIES} active={category} onSelect={setCategory} />
          </div>

          <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
            {filtered.length === 0 ? "No programmes found." : `Showing ${filtered.length} programme${filtered.length !== 1 ? "s" : ""}`}
          </p>

          {filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((p) => <ProgrammeCard key={p.id} programme={p} />)}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>No programmes match your search.</p>
              <button onClick={() => { setSearch(""); setCategory("All"); }} className="btn-secondary text-sm">Clear Filters</button>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 border-t" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        <div className="section-container text-center">
          <SectionHeading title="Not sure which programme to choose?" subtitle="Contact us and our team will help you find the right fit." centered />
          <Link to="/contact" className="btn-primary">Get in Touch</Link>
        </div>
      </section>
    </>
  );
}
