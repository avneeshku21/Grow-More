import { CheckCircle, Building2, Users, Award, MessageSquare } from "lucide-react";
import PageHeader    from "../../components/common/PageHeader";
import SectionHeading from "../../components/common/SectionHeading";
import ContactForm    from "../../components/common/ContactForm";

const EXTRA_FIELDS = [
  { name: "institution", label: "Institution Name", required: true,  placeholder: "Your college or university name" },
  { name: "designation", label: "Your Designation", required: false, placeholder: "e.g. Training & Placement Officer" },
];

export default function CollegePartnerships() {
  return (
    <>
      <PageHeader title="College Partnerships" subtitle="Partner with Grow More to bring structured training, workshops, and career development support to your students." breadcrumb="College Partnerships" />

      <section className="section-padding" style={{ background: "var(--bg)" }}>
        <div className="section-container">
          <div className="max-w-2xl">
            <SectionHeading title="Why Partner with Grow More?" subtitle="Grow More works directly with colleges and universities to extend practical learning opportunities to their students." />
            <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
              Many students do not have access to structured industry-relevant training within their academic schedule. By partnering with Grow More, your institution can provide students with organised programmes and expert-led workshops.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Partnerships are flexible — we work with your institution to design a programme that fits your calendar and student profile.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="section-container">
          <SectionHeading title="Benefits for Your Institution" centered />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[[Building2,"Structured Student Training","Provide students with organised training programmes on current, in-demand skills."],[Users,"Expert-Led Workshops","Bring focused workshops on topics like resume writing, Git, cloud computing, and more."],[Award,"Verifiable Certificates","Students completing programmes receive verifiable digital certificates."],[MessageSquare,"Career Readiness Support","Access to interview preparation and career development resources for your students."],[CheckCircle,"Flexible Collaboration","Programme formats and schedules are agreed upon to fit your institution's requirements."],[Users,"Mentor Network","Students work with mentors who have direct industry experience relevant to their field."]].map(([Icon, title, desc]) => (
              <div key={title} className="card">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: "rgba(85,65,248,0.15)" }}>
                  <Icon size={19} style={{ color: "var(--accent)" }} />
                </div>
                <h3 className="font-heading font-semibold text-white text-sm mb-2">{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: "var(--bg)" }}>
        <div className="section-container">
          <SectionHeading title="How the Collaboration Process Works" centered />
          <div className="grid sm:grid-cols-4 gap-5">
            {[["01","Send an Enquiry","Fill out the partnership enquiry form below with details about your institution."],["02","Initial Discussion","Our team will reach out to understand your requirements and student profile."],["03","Customise the Plan","We work together to design a programme that fits your institution."],["04","Begin Collaboration","Training sessions are scheduled, students are enrolled, and the programme begins."]].map(([step, title, desc]) => (
              <div key={step} className="card">
                <span className="font-heading font-bold text-5xl block mb-4 leading-none select-none" style={{ color: "rgba(123,108,246,0.15)" }}>{step}</span>
                <h3 className="font-heading font-semibold text-white text-sm mb-2">{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="section-container">
          <div className="max-w-xl mx-auto">
            <SectionHeading title="Partnership Enquiry" subtitle="Complete the form and our team will get back to you within 2 working days." centered />
            <ContactForm fields={EXTRA_FIELDS} submitLabel="Send Partnership Enquiry" successNote="Thank you for your interest. Our team will reach out within 2 working days to discuss next steps." />
          </div>
        </div>
      </section>
    </>
  );
}
