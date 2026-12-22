/**
 * PublicLayout.jsx
 * What: Shared layout wrapper for all public-facing pages.
 * Why:  Ensures every public page has the same Navbar and Footer
 *       without repeating them in each page component.
 * Where: src/layouts/PublicLayout.jsx
 * How:  React Router's <Outlet /> renders the matched child route
 *       in between the Navbar and Footer.
 */

import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Main page content — each route renders here */}
      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default PublicLayout;
