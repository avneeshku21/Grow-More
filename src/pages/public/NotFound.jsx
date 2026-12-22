/**
 * NotFound.jsx
 * What: 404 page displayed for any unmatched route.
 * Where: src/pages/public/NotFound.jsx
 */

import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4 text-center">
      <span className="text-7xl font-bold text-neutral-100">404</span>
      <h1 className="text-2xl font-semibold text-neutral-800">Page Not Found</h1>
      <p className="text-sm text-neutral-500 max-w-sm">
        The page you are looking for does not exist or the link may be incorrect.
      </p>
      <div className="flex gap-3 mt-2">
        <Link to="/" className="btn-primary">Go to Home</Link>
        <Link to="/contact" className="btn-secondary">Contact Us</Link>
      </div>
    </div>
  );
}

export default NotFound;
