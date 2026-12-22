/**
 * AppRoutes.jsx
 * What: Central routing configuration for the entire application.
 * Why:  All routes are defined in one place so it is easy to see
 *       the full site map and add new routes (including future dashboards)
 *       without touching individual pages.
 * Where: src/routes/AppRoutes.jsx
 * How:  Uses React Router DOM v6 nested routes.  The PublicLayout
 *       wraps all public pages so Navbar/Footer appear on every page.
 */

import { Routes, Route } from 'react-router-dom';

// Layout
import PublicLayout from '../layouts/PublicLayout';

// Public pages
import Home               from '../pages/public/Home';
import About              from '../pages/public/About';
import Programmes         from '../pages/public/Programmes';
import ProgrammeDetails   from '../pages/public/ProgrammeDetails';
import SummerTraining     from '../pages/public/SummerTraining';
import CareerDevelopment  from '../pages/public/CareerDevelopment';
import Workshops          from '../pages/public/Workshops';
import CollegePartnerships from '../pages/public/CollegePartnerships';
import Contact            from '../pages/public/Contact';
import FAQ                from '../pages/public/FAQ';
import VerifyCertificate  from '../pages/public/VerifyCertificate';

// Auth pages
import Login    from '../pages/auth/Login';
import Register from '../pages/auth/Register';

// 404 page
import NotFound from '../pages/public/NotFound';

function AppRoutes() {
  return (
    <Routes>
      {/* All public routes share the PublicLayout (Navbar + Footer) */}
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

        {/* Auth pages also use the shared layout so users still see the Nav */}
        <Route path="/login"    element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Catch-all 404 route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
