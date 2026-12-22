/**
 * AdminLogin.jsx — Admin login with fixed demo credentials.
 * SuperAdmin : admin@growmore.in   / Admin@1234
 * IT Team    : itteam@growmore.in  / ITTeam@1234
 */
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ShieldCheck, Copy, Check } from "lucide-react";

/* Demo credentials — clearly labelled, frontend-only */
const DEMO_CREDENTIALS = [
  { role: "superadmin", label: "SuperAdmin", email: "admin@growmore.in",   password: "Admin@1234"  },
  { role: "it-team",    label: "IT Team",    email: "itteam@growmore.in",  password: "ITTeam@1234" },
];

const ROLES = [
  { value: "superadmin", label: "SuperAdmin" },
  { value: "it-team",    label: "IT Team"    },
];

/* Small "copy to clipboard" button */
function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };
  return (
    <button
      type="button"
      onClick={handleCopy}
      className="p-1 rounded transition-colors"
      style={{ color: copied ? "#22C55E" : "var(--text-muted)" }}
      title="Copy"
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
    </button>
  );
}

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form,      setForm]      = useState({ email: "", password: "", role: "superadmin" });
  const [errors,    setErrors]    = useState({});
  const [showPass,  setShowPass]  = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  /* Fill form with the selected role's demo credentials */
  const autoFill = (cred) => {
    setForm({ email: cred.email, password: cred.password, role: cred.role });
    setErrors({});
  };

  const validate = () => {
    const errs = {};
    if (!form.email.trim())    errs.email    = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email address.";
    if (!form.password.trim()) errs.password = "Password is required.";
    if (errs.email || errs.password) return errs;

    /* Check against demo credentials */
    const match = DEMO_CREDENTIALS.find(
      (c) => c.email === form.email.trim() && c.password === form.password.trim() && c.role === form.role
    );
    if (!match) {
      errs.password = "Invalid credentials. Use the demo credentials shown below.";
    }
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    navigate("/admin/dashboard");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-10"
      style={{ background: "var(--bg)" }}
    >
      <div className="w-full max-w-md flex flex-col gap-5">

        {/* ── Demo credentials card ── */}
        <div
          className="rounded-[20px] border p-5"
          style={{ background: "var(--surface)", borderColor: "rgba(123,108,246,0.3)" }}
        >
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheck size={15} style={{ color: "var(--accent)" }} />
            <span className="text-xs font-semibold font-heading" style={{ color: "var(--accent)" }}>
              Demo Login Credentials
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {DEMO_CREDENTIALS.map((cred) => (
              <div
                key={cred.role}
                className="rounded-xl border p-3.5 cursor-pointer transition-all"
                style={{ borderColor: "var(--border)", background: "rgba(255,255,255,0.03)" }}
                onClick={() => autoFill(cred)}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(123,108,246,0.4)")}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
                title={`Click to auto-fill ${cred.label} credentials`}
              >
                <p className="text-xs font-semibold text-white mb-2 font-heading">{cred.label}</p>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] w-14 shrink-0" style={{ color: "var(--text-muted)" }}>Email</span>
                    <code
                      className="flex-1 text-[11px] font-mono px-2 py-1 rounded-md truncate"
                      style={{ background: "rgba(85,65,248,0.12)", color: "var(--accent)" }}
                    >
                      {cred.email}
                    </code>
                    <CopyBtn text={cred.email} />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] w-14 shrink-0" style={{ color: "var(--text-muted)" }}>Password</span>
                    <code
                      className="flex-1 text-[11px] font-mono px-2 py-1 rounded-md"
                      style={{ background: "rgba(85,65,248,0.12)", color: "var(--accent)" }}
                    >
                      {cred.password}
                    </code>
                    <CopyBtn text={cred.password} />
                  </div>
                </div>
                <p className="text-[9px] mt-2" style={{ color: "rgba(160,160,172,0.5)" }}>
                  Click this card to auto-fill
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Login card ── */}
        <div
          className="rounded-[24px] border p-8"
          style={{ background: "var(--surface)", borderColor: "var(--border)" }}
        >
          {/* Logo */}
          <div className="mb-7">
            <div className="flex items-center gap-3 mb-6">
              <span
                className="flex items-center justify-center w-9 h-9 rounded-xl text-white text-sm font-bold font-heading"
                style={{ background: "var(--primary)" }}
              >
                GM
              </span>
              <div>
                <p className="text-white font-heading font-semibold text-sm leading-tight">Grow More</p>
                <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>Admin Panel</p>
              </div>
            </div>
            <h1 className="font-heading font-semibold text-2xl text-white">Admin Sign In</h1>
            <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
              Student login is at{" "}
              <Link
                to="/login"
                style={{ color: "var(--accent)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--accent)")}
              >
                /login
              </Link>
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            {/* Role selector */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">Admin Role</label>
              <div className="grid grid-cols-2 gap-2">
                {ROLES.map(({ value, label }) => (
                  <label
                    key={value}
                    className="flex items-center justify-center px-4 py-2.5 rounded-lg border cursor-pointer text-sm transition-all"
                    style={
                      form.role === value
                        ? { background: "rgba(85,65,248,0.2)", borderColor: "var(--primary)", color: "var(--accent)", fontWeight: 500 }
                        : { background: "transparent", borderColor: "var(--border)", color: "var(--text-muted)" }
                    }
                  >
                    <input
                      type="radio" name="role" value={value}
                      checked={form.role === value} onChange={handleChange}
                      className="sr-only"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-white mb-1.5" htmlFor="admin-email">
                Email Address
              </label>
              <input
                id="admin-email" name="email" type="email"
                value={form.email} onChange={handleChange}
                placeholder="admin@growmore.in"
                className={`input-field ${errors.email ? "border-red-500/50" : ""}`}
              />
              {errors.email && (
                <p className="text-xs mt-1.5" style={{ color: "#F87171" }}>{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-white mb-1.5" htmlFor="admin-pass">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-pass" name="password"
                  type={showPass ? "text" : "password"}
                  value={form.password} onChange={handleChange}
                  placeholder="Enter admin password"
                  className={`input-field pr-11 ${errors.password ? "border-red-500/50" : ""}`}
                />
                <button
                  type="button" onClick={() => setShowPass((p) => !p)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: "var(--text-muted)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                  aria-label={showPass ? "Hide password" : "Show password"}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs mt-1.5" style={{ color: "#F87171" }}>{errors.password}</p>
              )}
            </div>

            <button type="submit" className="btn-primary w-full mt-1">
              Access Admin Dashboard
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
