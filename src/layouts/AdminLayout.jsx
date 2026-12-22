/**
 * AdminLayout.jsx — Wraps all /admin/* pages with sidebar + navbar.
 * Sidebar collapses on desktop, becomes a drawer on mobile.
 */
import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import AdminSidebar from "../components/admin/AdminSidebar";
import AdminNavbar  from "../components/admin/AdminNavbar";

// Map route paths to human-readable page titles
const PAGE_TITLES = {
  "/admin/dashboard":    "Dashboard Overview",
  "/admin/students":     "Student Management",
  "/admin/programmes":   "Internship Programmes",
  "/admin/applications": "Application Management",
  "/admin/batches":      "Training & Batches",
  "/admin/assignments":  "Assignments & Projects",
  "/admin/mentors":      "Mentors & Trainers",
  "/admin/certificates": "Certificate Management",
  "/admin/payments":     "Payments & Transactions",
  "/admin/reports":      "Reports & Analytics",
  "/admin/website":      "Website Content",
  "/admin/settings":     "Settings",
};

export default function AdminLayout() {
  const [collapsed,   setCollapsed]   = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const { pathname } = useLocation();

  const title = PAGE_TITLES[pathname] || "Admin";

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      <AdminSidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        closeMobile={() => setMobileOpen(false)}
      />

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <AdminNavbar
          title={title}
          onToggleSidebar={() => setCollapsed((p) => !p)}
          onToggleMobile={() => setMobileOpen((p) => !p)}
        />

        {/* Page content */}
        <main
          className="flex-1 overflow-y-auto p-5 lg:p-7"
          style={{ background: "var(--bg)" }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
