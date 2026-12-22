/**
 * AdminNavbar.jsx — Top bar: hamburger | page title | search | bell | profile
 * Props: title, onToggleSidebar, onToggleMobile
 */
import { useState } from "react";
import { Menu, Search, Bell, ChevronDown, LogOut, User, Settings } from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminNavbar({ title = "Dashboard", onToggleSidebar, onToggleMobile }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchVal,   setSearchVal]   = useState("");

  return (
    <header
      className="flex items-center gap-4 px-5 h-14 shrink-0 border-b"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      {/* Mobile hamburger */}
      <button
        onClick={onToggleMobile}
        className="md:hidden p-1.5 rounded-lg transition-colors"
        style={{ color: "var(--text-muted)" }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
        aria-label="Open sidebar"
      >
        <Menu size={20} />
      </button>

      {/* Desktop collapse toggle */}
      <button
        onClick={onToggleSidebar}
        className="hidden md:flex p-1.5 rounded-lg transition-colors"
        style={{ color: "var(--text-muted)" }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
        aria-label="Toggle sidebar"
      >
        <Menu size={18} />
      </button>

      {/* Page title */}
      <h1 className="font-heading font-semibold text-white text-sm hidden sm:block">{title}</h1>

      {/* Search — grows to fill space */}
      <div className="flex-1 max-w-xs relative ml-auto sm:ml-4">
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ color: "var(--text-muted)" }}
        />
        <input
          type="text"
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          placeholder="Search..."
          className="w-full pl-9 pr-4 py-1.5 text-xs rounded-lg border"
          style={{
            background: "rgba(255,255,255,0.04)",
            borderColor: "var(--border)",
            color: "var(--text)",
          }}
        />
      </div>

      {/* Notification bell */}
      <button
        className="relative p-2 rounded-lg transition-colors"
        style={{ color: "var(--text-muted)" }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
        aria-label="Notifications"
      >
        <Bell size={18} />
        {/* Badge */}
        <span
          className="absolute top-1 right-1 w-2 h-2 rounded-full"
          style={{ background: "var(--primary)" }}
        />
      </button>

      {/* Profile dropdown */}
      <div className="relative">
        <button
          onClick={() => setProfileOpen((p) => !p)}
          className="flex items-center gap-2 p-1.5 rounded-lg transition-colors"
          style={{ color: "var(--text-muted)" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
        >
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold font-heading"
            style={{ background: "var(--primary)" }}
          >
            A
          </div>
          <span className="text-xs font-medium text-white hidden sm:block">Admin</span>
          <ChevronDown size={13} className={`transition-transform duration-200 hidden sm:block ${profileOpen ? "rotate-180" : ""}`} />
        </button>

        {profileOpen && (
          <div
            className="absolute right-0 top-full mt-2 w-44 rounded-[14px] border py-1.5 shadow-2xl z-20"
            style={{ background: "#1A1A2E", borderColor: "var(--border)" }}
          >
            <div className="px-4 py-2 border-b" style={{ borderColor: "var(--border)" }}>
              <p className="text-xs font-semibold text-white">Admin User</p>
              <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>admin@growmore.in</p>
            </div>
            {[
              { icon: User,     label: "Profile",  path: "/admin/settings" },
              { icon: Settings, label: "Settings", path: "/admin/settings" },
            ].map(({ icon: Icon, label, path }) => (
              <Link
                key={label}
                to={path}
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors"
                style={{ color: "var(--text-muted)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
              >
                <Icon size={14} /> {label}
              </Link>
            ))}
            <div className="border-t mt-1" style={{ borderColor: "var(--border)" }}>
              <Link
                to="/admin/login"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors"
                style={{ color: "#F87171" }}
              >
                <LogOut size={14} /> Log Out
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
