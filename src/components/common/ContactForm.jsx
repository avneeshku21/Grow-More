/**
 * ContactForm.jsx — dark form with client-side validation.
 * Props: fields (extra fields), submitLabel, successNote
 */
import { useState } from "react";
import { CheckCircle } from "lucide-react";

export default function ContactForm({ fields = [], submitLabel = "Send Message", successNote }) {
  const [form,      setForm]      = useState({});
  const [errors,    setErrors]    = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: "" }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name?.trim())    errs.name    = "Name is required.";
    if (!form.email?.trim())   errs.email   = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email.";
    if (!form.message?.trim()) errs.message = "Message is required.";
    fields.forEach((f) => {
      if (f.required && !form[f.name]?.trim()) errs[f.name] = `${f.label} is required.`;
    });
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 py-12 text-center">
        <div
          className="flex items-center justify-center w-14 h-14 rounded-full mb-2"
          style={{ background: "rgba(85,65,248,0.15)" }}
        >
          <CheckCircle size={28} style={{ color: "var(--accent)" }} />
        </div>
        <h3 className="font-heading font-semibold text-lg text-white">Message Received</h3>
        <p className="text-sm max-w-sm" style={{ color: "var(--text-muted)" }}>
          {successNote || "Thank you for reaching out. Our team will respond within 1–2 working days."}
        </p>
        <p className="text-xs mt-1" style={{ color: "rgba(160,160,172,0.5)" }}>
          Demonstration only — no message was sent in this phase.
        </p>
        <button
          onClick={() => { setForm({}); setSubmitted(false); }}
          className="btn-secondary text-sm mt-3"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  const FieldError = ({ name }) =>
    errors[name] ? (
      <p className="text-xs mt-1.5" style={{ color: "#F87171" }}>{errors[name]}</p>
    ) : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-white mb-1.5" htmlFor="cf-name">
          Full Name <span style={{ color: "#F87171" }}>*</span>
        </label>
        <input
          id="cf-name" name="name" type="text"
          value={form.name || ""} onChange={handleChange}
          placeholder="Your full name"
          className={`input-field ${errors.name ? "border-red-500/60" : ""}`}
        />
        <FieldError name="name" />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-white mb-1.5" htmlFor="cf-email">
          Email Address <span style={{ color: "#F87171" }}>*</span>
        </label>
        <input
          id="cf-email" name="email" type="email"
          value={form.email || ""} onChange={handleChange}
          placeholder="you@example.com"
          className={`input-field ${errors.email ? "border-red-500/60" : ""}`}
        />
        <FieldError name="email" />
      </div>

      {/* Extra fields */}
      {fields.map((f) => (
        <div key={f.name}>
          <label className="block text-sm font-medium text-white mb-1.5" htmlFor={`cf-${f.name}`}>
            {f.label} {f.required && <span style={{ color: "#F87171" }}>*</span>}
          </label>
          <input
            id={`cf-${f.name}`} name={f.name} type={f.type || "text"}
            value={form[f.name] || ""} onChange={handleChange}
            placeholder={f.placeholder || ""}
            className={`input-field ${errors[f.name] ? "border-red-500/60" : ""}`}
          />
          <FieldError name={f.name} />
        </div>
      ))}

      {/* Message */}
      <div>
        <label className="block text-sm font-medium text-white mb-1.5" htmlFor="cf-message">
          Message <span style={{ color: "#F87171" }}>*</span>
        </label>
        <textarea
          id="cf-message" name="message" rows={4}
          value={form.message || ""} onChange={handleChange}
          placeholder="Write your message here..."
          className={`input-field resize-none ${errors.message ? "border-red-500/60" : ""}`}
        />
        <FieldError name="message" />
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto">
        {submitLabel}
      </button>
    </form>
  );
}
