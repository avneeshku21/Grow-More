/**
 * Navbar.jsx
 * Layout: logo left · links centered · auth buttons right
 * Sticky with blur-backdrop on scroll.
 */

import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import PoliciesDropdown from "./PoliciesDropdown";

const NAV_LINKS = [
  { label: "Home",        path: "/" },
  { label: "About",       path: "/about" },
  {
    label: "Programmes",
    path:  "/programmes",
    children: [
      { label: "Internship Programmes", path: "/programmes" },
      { label: "Summer Training",       path: "/summer-training" },
    ],
  },
  { label: "Career",      path: "/career-development" },
  { label: "Workshops",   path: "/workshops" },
  { label: "Partnerships",path: "/college-partnerships" },
  { label: "Policies & Guidelines", type: "policies" },
  { label: "Contact",     path: "/contact" },
];

export default function Navbar() {
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);

  const closeMobile  = ()      => setMobileOpen(false);
  const toggleDropdown = (lbl) => setDropdownOpen((p) => (p === lbl ? null : lbl));

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{
        background:    "rgba(14,14,22,0.82)",
        backdropFilter:"blur(14px)",
        borderColor:   "var(--border)",
      }}
    >
      <div className="section-container">
        <div className="flex items-center h-16">

          {/* ── Logo — left column ── */}
          <div className="flex-1 min-w-0 flex items-center">
            <Link
              to="/"
              onClick={closeMobile}
              className="inline-flex items-center gap-2.5 font-heading font-semibold text-white text-sm"
            >
              <span
                className="flex items-center justify-center w-8 h-8 rounded-lg text-white text-xs font-bold"
                style={{ background: "var(--primary)" }}
              >
                GM
              </span>
              Grow More
            </Link>
          </div>

          {/* ── Nav links — center column ── */}
          <nav className="hidden md:flex items-center gap-0.5 flex-1 justify-center">
            {NAV_LINKS.map((link) =>
              link.type === "policies" ? (
                /* ── Policies & Guidelines dropdown ── */
                <div key={link.label} className="relative">
                  <button
                    onClick={() => toggleDropdown(link.label)}
                    className="flex items-center gap-1 px-3 py-2 text-sm rounded-lg transition-colors"
                    style={{ color: dropdownOpen === link.label ? "var(--accent)" : "var(--text-muted)" }}
                    onMouseEnter={(e) => { if (dropdownOpen !== link.label) e.currentTarget.style.color = "var(--text)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = dropdownOpen === link.label ? "var(--accent)" : "var(--text-muted)"; }}
                  >
                    {link.label}
                    <ChevronDown
                      size={13}
                      className={`transition-transform duration-200 ${dropdownOpen === link.label ? "rotate-180" : ""}`}
                    />
                  </button>

                  {dropdownOpen === link.label && (
                    <PoliciesDropdown onClose={() => setDropdownOpen(null)} />
                  )}
                </div>
              ) : link.children ? (
                <div key={link.label} className="relative">
                  <button
                    onClick={() => toggleDropdown(link.label)}
                    className="flex items-center gap-1 px-3 py-2 text-sm rounded-lg transition-colors"
                    style={{ color: dropdownOpen === link.label ? "var(--accent)" : "var(--text-muted)" }}
                    onMouseEnter={(e) => { if (dropdownOpen !== link.label) e.currentTarget.style.color = "var(--text)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = dropdownOpen === link.label ? "var(--accent)" : "var(--text-muted)"; }}
                  >
                    {link.label}
                    <ChevronDown
                      size={13}
                      className={`transition-transform duration-200 ${dropdownOpen === link.label ? "rotate-180" : ""}`}
                    />
                  </button>

                  {dropdownOpen === link.label && (
                    <div
                      className="absolute top-full left-0 mt-2 w-52 rounded-[14px] border py-1.5 shadow-2xl"
                      style={{ background: "#1A1A2E", borderColor: "var(--border)" }}
                    >
                      {link.children.map((child) => (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          onClick={() => { setDropdownOpen(null); closeMobile(); }}
                          className={({ isActive }) =>
                            `block px-4 py-2.5 text-sm transition-colors ${
                              isActive ? "text-brand-accent" : "text-brand-muted hover:text-white"
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-3 py-2 text-sm rounded-lg transition-colors ${
                      isActive ? "text-brand-accent" : "text-brand-muted hover:text-white"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              )
            )}
          </nav>

          {/* ── Auth buttons — right column ── */}
          <div className="hidden md:flex items-center gap-3 flex-1 justify-end">
            <Link to="/login"    className="btn-ghost text-sm">Log in</Link>
            <Link to="/register" className="btn-primary text-sm px-4 py-2">Get Started</Link>
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="md:hidden p-2 rounded-lg transition-colors text-brand-muted hover:text-white ml-auto"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      {mobileOpen && (
        <div
          className="md:hidden border-t"
          style={{ background: "rgba(14,14,22,0.98)", borderColor: "var(--border)" }}
        >
          <nav className="section-container py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) =>
              link.type === "policies" ? (
                /* ── Mobile: Policies & Guidelines inline accordion ── */
                <div key={link.label}>
                  <button
                    onClick={() => toggleDropdown(link.label)}
                    className="flex items-center justify-between w-full px-3 py-2.5 text-sm rounded-lg transition-colors text-brand-muted hover:text-white"
                  >
                    {link.label}
                    <ChevronDown
                      size={13}
                      className={`transition-transform ${dropdownOpen === link.label ? "rotate-180" : ""}`}
                    />
                  </button>
                  {dropdownOpen === link.label && (
                    <div className="mt-1">
                      {/* Render the policies dropdown inline — close on outside click disabled in mobile */}
                      <PoliciesDropdown onClose={() => setDropdownOpen(null)} mobile />
                    </div>
                  )}
                </div>
              ) : link.children ? (
                <div key={link.label}>
                  <button
                    onClick={() => toggleDropdown(link.label)}
                    className="flex items-center justify-between w-full px-3 py-2.5 text-sm rounded-lg transition-colors text-brand-muted hover:text-white"
                  >
                    {link.label}
                    <ChevronDown
                      size={13}
                      className={`transition-transform ${dropdownOpen === link.label ? "rotate-180" : ""}`}
                    />
                  </button>
                  {dropdownOpen === link.label && (
                    <div className="pl-4 mt-1 flex flex-col gap-0.5">
                      {link.children.map((child) => (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          onClick={closeMobile}
                          className={({ isActive }) =>
                            `block px-3 py-2.5 text-sm rounded-lg transition-colors ${
                              isActive ? "text-brand-accent" : "text-brand-muted hover:text-white"
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={closeMobile}
                  className={({ isActive }) =>
                    `block px-3 py-2.5 text-sm rounded-lg transition-colors ${
                      isActive ? "text-brand-accent" : "text-brand-muted hover:text-white"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              )
            )}
            <div className="flex flex-col gap-2 mt-4 pt-4 border-t" style={{ borderColor: "var(--border)" }}>
              <Link to="/login"    onClick={closeMobile} className="btn-secondary w-full justify-center">Log in</Link>
              <Link to="/register" onClick={closeMobile} className="btn-primary  w-full justify-center">Get Started</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
