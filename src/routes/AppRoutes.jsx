/**
 * AppRoutes.jsx — Central routing for the entire application.
 * Public routes use PublicLayout (Navbar + Footer).
 * Admin routes use AdminLayout (sidebar + top navbar), no public nav.
 */
import { Routes, Route } from "react-router-dom";

// Layouts
import PublicLayout from "../layouts/PublicLayout";
import AdminLayout  from "../layouts/AdminLayout";

// Public pages
import Home               from "../pages/public/Home";
import About              from "../pages/public/About";
import Programmes         from "../pages/public/Programmes";
import ProgrammeDetails   from "../pages/public/ProgrammeDetails";
import SummerTraining     from "../pages/public/SummerTraining";
import CareerDevelopment  from "../pages/public/CareerDevelopment";
import Workshops          from "../pages/public/Workshops";
import CollegePartnerships from "../pages/public/CollegePartnerships";
import Contact            from "../pages/public/Contact";
import FAQ                from "../pages/public/FAQ";
import VerifyCertificate  from "../pages/public/VerifyCertificate";
import NotFound           from "../pages/public/NotFound";

// Auth pages (student)
import Login    from "../pages/auth/Login";
import Register from "../pages/auth/Register";

// Admin auth (separate)
import AdminLogin from "../pages/admin/AdminLogin";

// Admin dashboard pages
import Dashboard     from "../pages/admin/Dashboard";
import Students      from "../pages/admin/Students";
import AdminProg     from "../pages/admin/Programmes";
import Applications  from "../pages/admin/Applications";
import Batches       from "../pages/admin/Batches";
import Assignments   from "../pages/admin/Assignments";
import Mentors       from "../pages/admin/Mentors";
import Payments      from "../pages/admin/Payments";
import Certificates  from "../pages/admin/Certificates";
import Reports       from "../pages/admin/Reports";
import WebsiteContent from "../pages/admin/WebsiteContent";
import Settings      from "../pages/admin/Settings";

export default function AppRoutes() {
  return (
    <Routes>
      {/* ── Public website (Navbar + Footer) ── */}
      <Route element={<PublicLayout />}>
        <Route path="/"                      element={<Home />} />
        <Route path="/about"                 element={<About />} />
        <Route path="/programmes"            element={<Programmes />} />
        <Route path="/programmes/:id"        element={<ProgrammeDetails />} />
        <Route path="/summer-training"       element={<SummerTraining />} />
        <Route path="/career-development"    element={<CareerDevelopment />} />
        <Route path="/workshops"             element={<Workshops />} />
        <Route path="/college-partnerships"  element={<CollegePartnerships />} />
        <Route path="/contact"               element={<Contact />} />
        <Route path="/faq"                   element={<FAQ />} />
        <Route path="/verify-certificate"    element={<VerifyCertificate />} />
        {/* Student-only auth */}
        <Route path="/login"                 element={<Login />} />
        <Route path="/register"              element={<Register />} />
      </Route>

      {/* ── Admin login (no sidebar) ── */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* ── Admin dashboard (AdminLayout: sidebar + navbar) ── */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard"    element={<Dashboard />} />
        <Route path="students"     element={<Students />} />
        <Route path="programmes"   element={<AdminProg />} />
        <Route path="applications" element={<Applications />} />
        <Route path="batches"      element={<Batches />} />
        <Route path="assignments"  element={<Assignments />} />
        <Route path="mentors"      element={<Mentors />} />
        <Route path="payments"     element={<Payments />} />
        <Route path="certificates" element={<Certificates />} />
        <Route path="reports"      element={<Reports />} />
        <Route path="website"      element={<WebsiteContent />} />
        <Route path="settings"     element={<Settings />} />
        {/* Default /admin → /admin/dashboard */}
        <Route index element={<Dashboard />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
