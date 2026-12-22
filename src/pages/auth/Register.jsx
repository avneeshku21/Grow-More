/**
 * Register.jsx
 * What: Registration page UI with client-side validation.
 * Why:  Collects student details for future account creation.
 *       No real data storage in this phase.
 * Where: src/pages/auth/Register.jsx
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Info, CheckCircle } from 'lucide-react';

function Register() {
  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', college: '',
    course: '', password: '', confirmPassword: '',
  });
  const [errors, setErrors]     = useState({});
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitted, setSubmitted]     = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim())  errs.fullName = 'Full name is required.';
    if (!form.email.trim())     errs.email    = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email address.';
    if (!form.phone.trim())     errs.phone    = 'Phone number is required.';
    else if (!/^\+?[0-9\s\-]{7,15}$/.test(form.phone)) errs.phone = 'Enter a valid phone number.';
    if (!form.college.trim())   errs.college  = 'College/University name is required.';
    if (!form.course.trim())    errs.course   = 'Course is required.';
    if (!form.password)         errs.password = 'Password is required.';
    else if (form.password.length < 8) errs.password = 'Password must be at least 8 characters.';
    if (!form.confirmPassword)  errs.confirmPassword = 'Please confirm your password.';
    else if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match.';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-neutral-50">
        <div className="w-full max-w-md bg-white border border-neutral-200 rounded-lg p-8 text-center">
          <CheckCircle size={40} className="text-green-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-neutral-800 mb-2">Registration Received</h2>
          <p className="text-sm text-neutral-500 mb-1">
            Thank you, <strong>{form.fullName}</strong>!
          </p>
          <p className="text-sm text-neutral-500 mb-6">
            Your registration details have been submitted.
          </p>
          <p className="text-xs text-neutral-400 mb-6">
            This is a UI demonstration. No actual account was created in this phase.
            Real account creation will be implemented when the backend is ready.
          </p>
          <div className="flex flex-col gap-3">
            <button onClick={() => { setForm({ fullName:'', email:'', phone:'', college:'', course:'', password:'', confirmPassword:'' }); setSubmitted(false); }} className="btn-secondary w-full">
              Register Another
            </button>
            <Link to="/login" className="btn-primary w-full">Go to Login</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-12 px-4">
      <div className="w-full max-w-lg mx-auto">
        <div className="bg-white border border-neutral-200 rounded-lg p-8">
          {/* Header */}
          <div className="mb-7">
            <Link to="/" className="inline-flex items-center gap-2 text-blue-700 font-semibold text-sm mb-6">
              <span className="inline-flex items-center justify-center w-7 h-7 bg-blue-700 text-white rounded-md text-xs font-bold">GM</span>
              Grow More
            </Link>
            <h1 className="text-xl font-semibold text-neutral-800">Create your account</h1>
            <p className="text-sm text-neutral-500 mt-1">
              Already registered?{' '}
              <Link to="/login" className="text-blue-700 hover:underline">Log in here</Link>
            </p>
          </div>

          {/* Demo notice */}
          <div className="flex items-start gap-2 p-3 bg-blue-50 border border-blue-200 rounded-md mb-6">
            <Info size={14} className="text-blue-700 mt-0.5 shrink-0" />
            <p className="text-xs text-blue-700">
              This is a UI demonstration. No actual account is created and no data is stored in this phase.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="reg-name">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="reg-name" name="fullName" type="text"
                value={form.fullName} onChange={handleChange}
                placeholder="Your full name"
                className={`input-field ${errors.fullName ? 'border-red-400' : ''}`}
              />
              {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="reg-email">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="reg-email" name="email" type="email"
                value={form.email} onChange={handleChange}
                placeholder="you@example.com"
                className={`input-field ${errors.email ? 'border-red-400' : ''}`}
              />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="reg-phone">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                id="reg-phone" name="phone" type="tel"
                value={form.phone} onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
                className={`input-field ${errors.phone ? 'border-red-400' : ''}`}
              />
              {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
            </div>

            {/* College */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="reg-college">
                College / University <span className="text-red-500">*</span>
              </label>
              <input
                id="reg-college" name="college" type="text"
                value={form.college} onChange={handleChange}
                placeholder="Your institution name"
                className={`input-field ${errors.college ? 'border-red-400' : ''}`}
              />
              {errors.college && <p className="text-xs text-red-500 mt-1">{errors.college}</p>}
            </div>

            {/* Course */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="reg-course">
                Course / Programme <span className="text-red-500">*</span>
              </label>
              <input
                id="reg-course" name="course" type="text"
                value={form.course} onChange={handleChange}
                placeholder="e.g. B.Tech CSE, BCA, MCA"
                className={`input-field ${errors.course ? 'border-red-400' : ''}`}
              />
              {errors.course && <p className="text-xs text-red-500 mt-1">{errors.course}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="reg-pass">
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  id="reg-pass" name="password"
                  type={showPass ? 'text' : 'password'}
                  value={form.password} onChange={handleChange}
                  placeholder="Min. 8 characters"
                  className={`input-field pr-10 ${errors.password ? 'border-red-400' : ''}`}
                />
                <button type="button" onClick={() => setShowPass((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="reg-confirm">
                Confirm Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  id="reg-confirm" name="confirmPassword"
                  type={showConfirm ? 'text' : 'password'}
                  value={form.confirmPassword} onChange={handleChange}
                  placeholder="Re-enter your password"
                  className={`input-field pr-10 ${errors.confirmPassword ? 'border-red-400' : ''}`}
                />
                <button type="button" onClick={() => setShowConfirm((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600">
                  {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">{errors.confirmPassword}</p>}
            </div>

            <button type="submit" className="btn-primary w-full mt-1">
              Create Account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
