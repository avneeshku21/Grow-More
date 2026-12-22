/**
 * ContactForm.jsx
 * What: General-purpose enquiry / contact form with client-side validation.
 * Why:  Reusable across Contact Us, College Partnerships, and other pages.
 * Where: src/components/common/ContactForm.jsx
 * Props:
 *   - fields      {Array}   — additional field definitions beyond name/email/message
 *   - submitLabel {string}  — label for the submit button (default: "Send Message")
 *   - successNote {string}  — note displayed after a successful mock submission
 */

import { useState } from 'react';
import { CheckCircle } from 'lucide-react';

function ContactForm({ fields = [], submitLabel = 'Send Message', successNote }) {
  const [form, setForm]       = useState({});
  const [errors, setErrors]   = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name?.trim())    newErrors.name    = 'Name is required.';
    if (!form.email?.trim())   newErrors.email   = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email))
                               newErrors.email   = 'Enter a valid email address.';
    if (!form.message?.trim()) newErrors.message = 'Message is required.';

    // Validate extra fields
    fields.forEach((f) => {
      if (f.required && !form[f.name]?.trim()) {
        newErrors[f.name] = `${f.label} is required.`;
      }
    });

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    // Demo: no real API call
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 py-10 text-center">
        <CheckCircle size={40} className="text-green-500" />
        <h3 className="text-lg font-semibold text-neutral-800">Message Received</h3>
        <p className="text-sm text-neutral-500 max-w-sm">
          {successNote ||
            'Thank you for reaching out. Our team will get back to you within 1–2 working days.'}
        </p>
        <p className="text-xs text-neutral-400 mt-1">
          (This is a demonstration — no real message was sent in this phase.)
        </p>
        <button
          onClick={() => { setForm({}); setSubmitted(false); }}
          className="mt-3 btn-secondary text-sm"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="cf-name">
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          id="cf-name"
          name="name"
          type="text"
          value={form.name || ''}
          onChange={handleChange}
          placeholder="Your full name"
          className={`input-field ${errors.name ? 'border-red-400 focus:ring-red-400' : ''}`}
        />
        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="cf-email">
          Email Address <span className="text-red-500">*</span>
        </label>
        <input
          id="cf-email"
          name="email"
          type="email"
          value={form.email || ''}
          onChange={handleChange}
          placeholder="you@example.com"
          className={`input-field ${errors.email ? 'border-red-400 focus:ring-red-400' : ''}`}
        />
        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
      </div>

      {/* Extra fields passed via props */}
      {fields.map((f) => (
        <div key={f.name}>
          <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor={`cf-${f.name}`}>
            {f.label} {f.required && <span className="text-red-500">*</span>}
          </label>
          <input
            id={`cf-${f.name}`}
            name={f.name}
            type={f.type || 'text'}
            value={form[f.name] || ''}
            onChange={handleChange}
            placeholder={f.placeholder || ''}
            className={`input-field ${errors[f.name] ? 'border-red-400 focus:ring-red-400' : ''}`}
          />
          {errors[f.name] && <p className="text-xs text-red-500 mt-1">{errors[f.name]}</p>}
        </div>
      ))}

      {/* Message */}
      <div>
        <label className="block text-sm font-medium text-neutral-700 mb-1" htmlFor="cf-message">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={4}
          value={form.message || ''}
          onChange={handleChange}
          placeholder="Write your message here..."
          className={`input-field resize-none ${errors.message ? 'border-red-400 focus:ring-red-400' : ''}`}
        />
        {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto">
        {submitLabel}
      </button>
    </form>
  );
}

export default ContactForm;
