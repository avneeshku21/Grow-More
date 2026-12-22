/**
 * Navbar.jsx
 * What: The site-wide top navigation bar.
 * Why:  Gives users consistent, accessible navigation on every page.
 *       Collapses into a mobile hamburger menu on small screens.
 * Where: src/components/layout/Navbar.jsx
 */

import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

// Navigation link definitions
const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  {
    label: 'Programmes',
    path: '/programmes',
    children: [
      { label: 'Internship Programmes', path: '/programmes' },
      { label: 'Summer Training', path: '/summer-training' },
    ],
  },
  { label: 'Career Development', path: '/career-development' },
  { label: 'Workshops', path: '/workshops' },
  { label: 'College Partnerships', path: '/college-partnerships' },
  { label: 'Contact', path: '/contact' },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null); // stores the label of open dropdown

  const toggleMobile = () => setMobileOpen((prev) => !prev);
  const closeMobile  = () => setMobileOpen(false);

  const toggleDropdown = (label) =>
    setDropdownOpen((prev) => (prev === label ? null : label));

  return (
    <header className="bg-white border-b border-neutral-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMobile}
            className="flex items-center gap-2 text-blue-700 font-semibold text-lg tracking-tight"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-700 text-white rounded-md text-sm font-bold">
              GM
            </span>
            Grow More
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                // Dropdown menu item
                <div key={link.label} className="relative">
                  <button
                    onClick={() => toggleDropdown(link.label)}
                    className="flex items-center gap-1 px-3 py-2 text-sm text-neutral-600 hover:text-blue-700 rounded-md hover:bg-neutral-50 transition-colors"
                  >
                    {link.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${dropdownOpen === link.label ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {dropdownOpen === link.label && (
                    <div className="absolute top-full left-0 mt-1 w-52 bg-white border border-neutral-200 rounded-md shadow-md py-1 z-50">
                      {link.children.map((child) => (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          onClick={() => setDropdownOpen(null)}
                          className={({ isActive }) =>
                            `block px-4 py-2 text-sm transition-colors ${
                              isActive
                                ? 'text-blue-700 bg-blue-50'
                                : 'text-neutral-700 hover:text-blue-700 hover:bg-neutral-50'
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
                    `px-3 py-2 text-sm rounded-md transition-colors ${
                      isActive
                        ? 'text-blue-700 font-medium'
                        : 'text-neutral-600 hover:text-blue-700 hover:bg-neutral-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              )
            )}
          </nav>

          {/* Desktop CTA buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="btn-secondary text-sm px-4 py-2">
              Log In
            </Link>
            <Link to="/register" className="btn-primary text-sm px-4 py-2">
              Register
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={toggleMobile}
            className="md:hidden p-2 text-neutral-600 hover:text-blue-700 rounded-md hover:bg-neutral-50 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white">
          <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label}>
                  <button
                    onClick={() => toggleDropdown(link.label)}
                    className="flex items-center justify-between w-full px-3 py-2.5 text-sm text-neutral-700 hover:text-blue-700 rounded-md hover:bg-neutral-50 transition-colors"
                  >
                    {link.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${dropdownOpen === link.label ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {dropdownOpen === link.label && (
                    <div className="pl-4 flex flex-col gap-1 mt-1">
                      {link.children.map((child) => (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          onClick={closeMobile}
                          className={({ isActive }) =>
                            `block px-3 py-2 text-sm rounded-md transition-colors ${
                              isActive
                                ? 'text-blue-700 bg-blue-50 font-medium'
                                : 'text-neutral-600 hover:text-blue-700 hover:bg-neutral-50'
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
                    `block px-3 py-2.5 text-sm rounded-md transition-colors ${
                      isActive
                        ? 'text-blue-700 bg-blue-50 font-medium'
                        : 'text-neutral-700 hover:text-blue-700 hover:bg-neutral-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              )
            )}

            {/* Mobile auth buttons */}
            <div className="flex flex-col gap-2 mt-3 pt-3 border-t border-neutral-200">
              <Link to="/login"    onClick={closeMobile} className="btn-secondary w-full">Log In</Link>
              <Link to="/register" onClick={closeMobile} className="btn-primary  w-full">Register</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
