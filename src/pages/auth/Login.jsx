/**
 * Login.jsx
 * What: Login page UI — email, password, and account type selection.
 * Why:  Provides the visual login experience for all three user types.
 *       No real authentication in this phase.
 * Where: src/pages/auth/Login.jsx
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Info } from 'lucide-react';

// Account types shown as selectable options
const ACCOUNT_TYPES = [
  { value: 'student',    label: 'Student' },
  { value: 'it-team',    label: 'IT Team' },
  { value: 'superadmin', label: 'SuperAdmin' },
];

function Login() {
  const [form, setForm]       = useState({ email: '', password: '', accountType: 'student' });
  const [errors, setErrors]   = useState({});
  const [showPass, setShowPass] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.email.trim())    errs.email    = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email address.';
    if (!form.password.trim()) errs.password = 'Password is required.';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-neutral-50">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white border border-neutral-200 rounded-lg p-8">
          {/* Header */}
          <div className="mb-7">
            <Link to="/" className="inline-flex items-center gap-2 text-blue-700 font-semibold text-sm mb-6">
              <span className="inline-flex items-center justify-center w-7 h-7 bg-blue-700 text-white rounded-md text-xs font-bold">GM</span>
              Grow More
            </Link>
            <h1 className="text-xl font-semibold text-neutral-800">Log in to your account</h1>
            <p className="text-sm text-neutral-500 mt-1">
              Don't have an account?{' '}
              <Link to="/register" className="text-blue-700 hover:underline">Register here</Link>
            </p>
          </div>

          {/* Demo notice */}
          <div className="flex items-start gap-2 p-3 bg-blue-50 border border-blue-200 rounded-md mb-6">
            <Info size={14} className="text-blue-700 mt-0.5 shrink-0" />
            <p className="text-xs text-blue-700">
              This is a UI demonstration. No real login takes place in this phase.
            </p>
          </div>

          {/* Success state */}
          {submitted ? (
            <div className="text-center py-6">
              <p className="text-sm font-medium text-neutral-800 mb-2">Login form submitted (Demo)</p>
              <p className="text-sm text-neutral-500 mb-1">
                Account type selected: <strong>{ACCOUNT_TYPES.find(a => a.value === form.accountType)?.label}</strong>
              </p>
              <p className="text-xs text-neutral-400 mb-6">
                Real authentication will be implemented in a future phase.
              </p>
              <button onClick={() => setSubmitted(false)} className="btn-secondary text-sm">
                Back to Login
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              {/* Account Type */}
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Account Type
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {ACCOUNT_TYPES.map(({ value, label }) => (
                    <label
                      key={value}
                      className={`flex items-center justify-center gap-1.5 px-3 py-2.5 border rounded-md cursor-pointer text-sm transition-colors ${
                        form.accountType === value
                          ? 'border-blue-700 bg-blue-50 text-blue-700 font-medium'
                          : 'border-neutral-200 text-neutral-600 hover:border-neutral-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="accountType"
                        value={value}
                        checked={form.accountType === value}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      {label}
                    </label>
                  ))}
                </div>
                <p className="text-xs text-neutral-400 mt-1.5">
                  For display purposes only — selection does not grant permissions.
                </p>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="login-email">
                  Email Address
                </label>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`input-field ${errors.email ? 'border-red-400' : ''}`}
                />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="login-password">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    name="password"
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className={`input-field pr-10 ${errors.password ? 'border-red-400' : ''}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
              </div>

              <button type="submit" className="btn-primary w-full">
                Log In
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;
