import { Mail, Phone, MapPin, Clock } from "lucide-react";
import PageHeader    from "../../components/common/PageHeader";
import SectionHeading from "../../components/common/SectionHeading";
import ContactForm    from "../../components/common/ContactForm";

const EXTRA_FIELDS = [
  { name: "phone",   label: "Phone Number", required: false, placeholder: "+91 XXXXX XXXXX", type: "tel" },
  { name: "subject", label: "Subject",      required: false, placeholder: "e.g. Enquiry about Web Development programme" },
];

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact Us" subtitle="Have a question or want to know more? We would be happy to hear from you." breadcrumb="Contact Us" />

      <section className="section-padding" style={{ background: "var(--bg)" }}>
        <div className="section-container">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <SectionHeading title="Send Us a Message" subtitle="Fill in the form and our team will respond within 1-2 working days." />
              <ContactForm fields={EXTRA_FIELDS} submitLabel="Send Message" />
            </div>

            <div className="lg:col-span-2 flex flex-col gap-6">
              <div>
                <SectionHeading title="Contact Information" />
                <div className="flex flex-col gap-4">
                  {[[Mail,"Email","contact@growmore.in"],[Phone,"Phone","+91 XXXXX XXXXX"],[MapPin,"Address","India"]].map(([Icon, label, value]) => (
                    <div key={label} className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(85,65,248,0.15)" }}>
                        <Icon size={15} style={{ color: "var(--accent)" }} />
                      </div>
                      <div>
                        <p className="text-xs mb-0.5" style={{ color: "var(--text-muted)" }}>{label}</p>
                        <p className="text-sm text-white">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card">
                <div className="flex items-center gap-2 mb-3">
                  <Clock size={15} style={{ color: "var(--accent)" }} />
                  <h3 className="font-heading font-semibold text-white text-sm">Response Time</h3>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  We typically respond within 1–2 working days. For urgent matters, include a contact number in your message.
                </p>
              </div>

              <div className="card" style={{ background: "rgba(255,255,255,0.03)" }}>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                  <strong className="text-white">Note:</strong> Contact details shown here are placeholders for demonstration purposes. Real contact information will be updated when the platform goes live.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
