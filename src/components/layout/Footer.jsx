/**
 * Footer.jsx
 * What: The site-wide footer with navigation links and company info.
 * Why:  Provides consistent bottom navigation and contact information
 *       on every public page.
 * Where: src/components/layout/Footer.jsx
 */

import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  Programmes: [
    { label: 'Internship Programmes', path: '/programmes' },
    { label: 'Summer Training', path: '/summer-training' },
    { label: 'Workshops', path: '/workshops' },
    { label: 'Career Development', path: '/career-development' },
  ],
  Company: [
    { label: 'About Us', path: '/about' },
    { label: 'College Partnerships', path: '/college-partnerships' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'FAQ', path: '/faq' },
  ],
  'Quick Links': [
    { label: 'Register', path: '/register' },
    { label: 'Login', path: '/login' },
    { label: 'Verify Certificate', path: '/verify-certificate' },
  ],
};

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-neutral-900 text-neutral-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-white font-semibold text-lg mb-4"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-md text-sm font-bold">
                GM
              </span>
              Grow More
            </Link>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-xs">
              Helping students and fresh graduates build practical skills,
              gain industry experience, and prepare for meaningful careers.
            </p>

            {/* Contact details */}
            <div className="mt-6 flex flex-col gap-2.5">
              <span className="flex items-center gap-2 text-sm text-neutral-400">
                <Mail size={15} className="text-neutral-500 shrink-0" />
                contact@growmore.in
              </span>
              <span className="flex items-center gap-2 text-sm text-neutral-400">
                <Phone size={15} className="text-neutral-500 shrink-0" />
                +91 XXXXX XXXXX
              </span>
              <span className="flex items-center gap-2 text-sm text-neutral-400">
                <MapPin size={15} className="text-neutral-500 shrink-0" />
                India
              </span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-white text-sm font-semibold mb-4">{section}</h3>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm text-neutral-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-neutral-500">
            &copy; {year} Grow More. All rights reserved.
          </p>
          <p className="text-xs text-neutral-600">
            Education &amp; Career Development Platform
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
