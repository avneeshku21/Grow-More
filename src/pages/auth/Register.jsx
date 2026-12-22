import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Info, CheckCircle } from "lucide-react";

export default function Register() {
  const [form, setForm] = useState({ fullName:"", email:"", phone:"", college:"", course:"", password:"", confirmPassword:"" });
  const [errors,      setErrors]      = useState({});
  const [showPass,    setShowPass]    = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitted,   setSubmitted]   = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim())  errs.fullName = "Full name is required.";
    if (!form.email.trim())     errs.email    = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email address.";
    if (!form.phone.trim())     errs.phone    = "Phone number is required.";
    else if (!/^\+?[0-9\s\-]{7,15}$/.test(form.phone)) errs.phone = "Enter a valid phone number.";
    if (!form.college.trim())   errs.college  = "College / University name is required.";
    if (!form.course.trim())    errs.course   = "Course is required.";
    if (!form.password)         errs.password = "Password is required.";
    else if (form.password.length < 8) errs.password = "Password must be at least 8 characters.";
    if (!form.confirmPassword)  errs.confirmPassword = "Please confirm your password.";
    else if (form.password !== form.confirmPassword) errs.confirmPassword = "Passwords do not match.";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
  };

  const FieldError = ({ name }) =>
    errors[name] ? <p className="text-xs mt-1.5" style={{ color: "#F87171" }}>{errors[name]}</p> : null;

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-16" style={{ background: "var(--bg)" }}>
        <div className="w-full max-w-md rounded-[24px] border p-8 text-center" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
          <div className="flex items-center justify-center w-14 h-14 rounded-full mx-auto mb-4" style={{ background: "rgba(85,65,248,0.15)" }}>
            <CheckCircle size={28} style={{ color: "var(--accent)" }} />
          </div>
          <h2 className="font-heading font-semibold text-2xl text-white mb-2">Registration Received</h2>
          <p className="text-sm mb-1" style={{ color: "var(--text-muted)" }}>Thank you, <strong className="text-white">{form.fullName}</strong>!</p>
          <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>Your registration details have been submitted.</p>
          <p className="text-xs mb-6" style={{ color: "rgba(160,160,172,0.5)" }}>This is a UI demonstration. No actual account was created in this phase.</p>
          <div className="flex flex-col gap-3">
            <button onClick={() => { setForm({ fullName:"",email:"",phone:"",college:"",course:"",password:"",confirmPassword:"" }); setSubmitted(false); }} className="btn-secondary w-full">Register Another</button>
            <Link to="/login" className="btn-primary w-full">Go to Login</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4" style={{ background: "var(--bg)" }}>
      <div className="w-full max-w-lg mx-auto">
        <div className="rounded-[24px] border p-8" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
          {/* Header */}
          <div className="mb-7">
            <Link to="/" className="inline-flex items-center gap-2.5 font-heading font-semibold text-white text-sm mb-6">
              <span className="flex items-center justify-center w-7 h-7 rounded-lg text-white text-xs font-bold" style={{ background: "var(--primary)" }}>GM</span>
              Grow More
            </Link>
            <h1 className="font-heading font-semibold text-2xl text-white">Create your account</h1>
            <p className="text-sm mt-1.5" style={{ color: "var(--text-muted)" }}>
              Already registered?{" "}
              <Link to="/login" className="transition-colors" style={{ color: "var(--accent)" }} onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--accent)")}>
                Log in here
              </Link>
            </p>
          </div>

          {/* Demo notice */}
          <div className="flex items-start gap-2.5 p-3.5 rounded-xl border mb-6" style={{ background: "rgba(85,65,248,0.08)", borderColor: "rgba(123,108,246,0.25)" }}>
            <Info size={14} style={{ color: "var(--accent)", marginTop: 1, flexShrink: 0 }} />
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>UI demonstration — no actual account is created and no data is stored in this phase.</p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            {[
              { id:"reg-name",    name:"fullName",        label:"Full Name",           type:"text",     placeholder:"Your full name",           required:true  },
              { id:"reg-email",   name:"email",           label:"Email Address",       type:"email",    placeholder:"you@example.com",          required:true  },
              { id:"reg-phone",   name:"phone",           label:"Phone Number",        type:"tel",      placeholder:"+91 XXXXX XXXXX",          required:true  },
              { id:"reg-college", name:"college",         label:"College / University",type:"text",     placeholder:"Your institution name",    required:true  },
              { id:"reg-course",  name:"course",          label:"Course / Programme",  type:"text",     placeholder:"e.g. B.Tech CSE, BCA, MCA",required:true  },
            ].map(({ id, name, label, type, placeholder, required }) => (
              <div key={id}>
                <label className="block text-sm font-medium text-white mb-1.5" htmlFor={id}>
                  {label} {required && <span style={{ color: "#F87171" }}>*</span>}
                </label>
                <input id={id} name={name} type={type} value={form[name]} onChange={handleChange} placeholder={placeholder}
                  className={`input-field ${errors[name] ? "border-red-500/50" : ""}`} />
                <FieldError name={name} />
              </div>
            ))}

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-white mb-1.5" htmlFor="reg-pass">Password <span style={{ color: "#F87171" }}>*</span></label>
              <div className="relative">
                <input id="reg-pass" name="password" type={showPass ? "text" : "password"} value={form.password} onChange={handleChange} placeholder="Min. 8 characters" className={`input-field pr-11 ${errors.password ? "border-red-500/50" : ""}`} />
                <button type="button" onClick={() => setShowPass((p) => !p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors" style={{ color: "var(--text-muted)" }} onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <FieldError name="password" />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-white mb-1.5" htmlFor="reg-confirm">Confirm Password <span style={{ color: "#F87171" }}>*</span></label>
              <div className="relative">
                <input id="reg-confirm" name="confirmPassword" type={showConfirm ? "text" : "password"} value={form.confirmPassword} onChange={handleChange} placeholder="Re-enter your password" className={`input-field pr-11 ${errors.confirmPassword ? "border-red-500/50" : ""}`} />
                <button type="button" onClick={() => setShowConfirm((p) => !p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors" style={{ color: "var(--text-muted)" }} onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}>
                  {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <FieldError name="confirmPassword" />
            </div>

            <button type="submit" className="btn-primary w-full mt-1">Create Account</button>
          </form>
        </div>
      </div>
    </div>
  );
}
