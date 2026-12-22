import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 px-4 text-center" style={{ background: "var(--bg)" }}>
      <span className="font-heading font-bold text-8xl select-none" style={{ color: "rgba(123,108,246,0.15)" }}>404</span>
      <h1 className="font-heading font-semibold text-2xl text-white">Page Not Found</h1>
      <p className="text-sm max-w-sm" style={{ color: "var(--text-muted)" }}>The page you are looking for does not exist or the link may be incorrect.</p>
      <div className="flex gap-3 mt-2">
        <Link to="/"        className="btn-primary">Go to Home</Link>
        <Link to="/contact" className="btn-secondary">Contact Us</Link>
      </div>
    </div>
  );
}
