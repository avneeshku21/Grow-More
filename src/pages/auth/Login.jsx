import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Info } from "lucide-react";

const ACCOUNT_TYPES = [
  { value: "student",    label: "Student" },
  { value: "it-team",    label: "IT Team" },
  { value: "superadmin", label: "SuperAdmin" },
];

export default function Login() {
  const [form,      setForm]      = useState({ email: "", password: "", accountType: "student" });
  const [errors,    setErrors]    = useState({});
  const [showPass,  setShowPass]  = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.email.trim())    errs.email    = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email address.";
    if (!form.password.trim()) errs.password = "Password is required.";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16" style={{ background: "var(--bg)" }}>
      <div className="w-full max-w-md">
        <div
          className="rounded-[24px] border p-8"
          style={{ background: "var(--surface)", borderColor: "var(--border)" }}
        >
          {/* Header */}
          <div className="mb-7">
            <Link to="/" className="inline-flex items-center gap-2.5 font-heading font-semibold text-white text-sm mb-6">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg text-white text-xs font-bold" style={{ background: "var(--primary)" }}>GM</span>
              Grow More
            </Link>
            <h1 className="font-heading font-semibold text-2xl text-white">Log in to your account</h1>
            <p className="text-sm mt-1.5" style={{ color: "var(--text-muted)" }}>
              Don&apos;t have an account?{" "}
              <Link to="/register" className="transition-colors" style={{ color: "var(--accent)" }} onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--accent)")}>
                Register here
              </Link>
            </p>
          </div>

          {/* Demo notice */}
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl border mb-6" style={{ background: "rgba(85,65,248,0.08)", borderColor: "rgba(123,108,246,0.25)" }}>
            <Info size={14} style={{ color: "var(--accent)", marginTop: 1, flexShrink: 0 }} />
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>This is a UI demonstration. No real login takes place in this phase.</p>
          </div>

          {submitted ? (
            <div className="text-center py-6">
              <p className="font-medium text-white mb-2 text-sm">Login form submitted (Demo)</p>
              <p className="text-sm mb-1" style={{ color: "var(--text-muted)" }}>
                Account type: <strong style={{ color: "var(--accent)" }}>{ACCOUNT_TYPES.find((a) => a.value === form.accountType)?.label}</strong>
              </p>
              <p className="text-xs mb-6" style={{ color: "rgba(160,160,172,0.5)" }}>Real authentication will be implemented in a future phase.</p>
              <button onClick={() => setSubmitted(false)} className="btn-secondary text-sm">Back to Login</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              {/* Account type */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">Account Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {ACCOUNT_TYPES.map(({ value, label }) => (
                    <label
                      key={value}
                      className="flex items-center justify-center px-3 py-2.5 rounded-lg border cursor-pointer text-sm transition-all"
                      style={
                        form.accountType === value
                          ? { background: "rgba(85,65,248,0.2)", borderColor: "var(--primary)", color: "var(--accent)", fontWeight: 500 }
                          : { background: "transparent", borderColor: "var(--border)", color: "var(--text-muted)" }
                      }
                    >
                      <input type="radio" name="accountType" value={value} checked={form.accountType === value} onChange={handleChange} className="sr-only" />
                      {label}
                    </label>
                  ))}
                </div>
                <p className="text-xs mt-1.5" style={{ color: "rgba(160,160,172,0.5)" }}>For display only — does not grant permissions.</p>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-white mb-1.5" htmlFor="login-email">Email Address</label>
                <input id="login-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={`input-field ${errors.email ? "border-red-500/50" : ""}`} />
                {errors.email && <p className="text-xs mt-1.5" style={{ color: "#F87171" }}>{errors.email}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-white mb-1.5" htmlFor="login-pass">Password</label>
                <div className="relative">
                  <input id="login-pass" name="password" type={showPass ? "text" : "password"} value={form.password} onChange={handleChange} placeholder="Enter your password" className={`input-field pr-11 ${errors.password ? "border-red-500/50" : ""}`} />
                  <button type="button" onClick={() => setShowPass((p) => !p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors" style={{ color: "var(--text-muted)" }} onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")} aria-label={showPass ? "Hide password" : "Show password"}>
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && <p className="text-xs mt-1.5" style={{ color: "#F87171" }}>{errors.password}</p>}
              </div>

              <button type="submit" className="btn-primary w-full mt-1">Log In</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
