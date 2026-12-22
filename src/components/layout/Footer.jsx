/**
 * Footer.jsx — dark footer with link columns, newsletter input, social icons.
 */

import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ArrowRight, Globe, Share2, Code2, Camera } from "lucide-react";
import { useState } from "react";

const COLUMNS = {
  Programmes: [
    { label: "Internship Programmes", path: "/programmes" },
    { label: "Summer Training",       path: "/summer-training" },
    { label: "Workshops",             path: "/workshops" },
    { label: "Career Development",    path: "/career-development" },
  ],
  Company: [
    { label: "About Us",              path: "/about" },
    { label: "College Partnerships",  path: "/college-partnerships" },
    { label: "Contact Us",            path: "/contact" },
    { label: "FAQ",                   path: "/faq" },
  ],
  "Quick Links": [
    { label: "Register",              path: "/register" },
    { label: "Login",                 path: "/login" },
    { label: "Verify Certificate",    path: "/verify-certificate" },
  ],
};

const SOCIAL = [
  { icon: Globe,  label: "Website",   href: "#" },
  { icon: Share2, label: "LinkedIn",  href: "#" },
  { icon: Code2,  label: "GitHub",    href: "#" },
  { icon: Camera, label: "Instagram", href: "#" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [subbed, setSubbed] = useState(false);

  const handleSub = (e) => {
    e.preventDefault();
    if (email.trim()) setSubbed(true);
  };

  return (
    <footer style={{ background: "#0A0A12", borderTop: "1px solid var(--border)" }}>
      <div className="section-container py-16">

        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand column — 2 col span */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5 font-heading font-semibold text-white text-sm mb-5">
              <span
                className="flex items-center justify-center w-8 h-8 rounded-lg text-white text-xs font-bold"
                style={{ background: "var(--primary)" }}
              >
                GM
              </span>
              Grow More
            </Link>

            <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-muted)" }}>
              Helping students and fresh graduates build practical skills,
              gain industry experience, and prepare for meaningful careers.
            </p>

            {/* Newsletter */}
            {!subbed ? (
              <form onSubmit={handleSub} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="input-field text-xs py-2.5 flex-1"
                />
                <button type="submit" className="btn-primary px-3 py-2.5" aria-label="Subscribe">
                  <ArrowRight size={15} />
                </button>
              </form>
            ) : (
              <p className="text-xs" style={{ color: "var(--accent)" }}>
                ✓ You are subscribed. We will be in touch!
              </p>
            )}

            {/* Contact */}
            <div className="mt-6 flex flex-col gap-2.5">
              {[
                { icon: Mail,   text: "contact@growmore.in" },
                { icon: Phone,  text: "+91 XXXXX XXXXX" },
                { icon: MapPin, text: "India" },
              ].map(({ icon: Icon, text }) => (
                <span key={text} className="flex items-center gap-2 text-xs" style={{ color: "var(--text-muted)" }}>
                  <Icon size={13} style={{ color: "var(--accent)", flexShrink: 0 }} />
                  {text}
                </span>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(COLUMNS).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-xs font-semibold uppercase tracking-widest mb-5 font-heading" style={{ color: "var(--text-muted)" }}>
                {section}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-sm transition-colors"
                      style={{ color: "var(--text-muted)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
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
        <div
          className="mt-14 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            &copy; {year} Grow More. All rights reserved.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {SOCIAL.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex items-center justify-center w-8 h-8 rounded-lg border transition-all duration-200"
                style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--accent)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)";  e.currentTarget.style.color = "var(--text-muted)"; }}
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
