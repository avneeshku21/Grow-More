import { Link } from "react-router-dom";
import { FileText, MessageSquare, Code, Users } from "lucide-react";
import PageHeader    from "../../components/common/PageHeader";
import SectionHeading from "../../components/common/SectionHeading";

const SERVICES = [
  { icon: FileText,     title: "Resume and LinkedIn Guidance",  desc: "Structured guidance on building a resume that clearly communicates your skills and experience, including formatting and tailoring for specific roles.",              topics: ["Resume structure and formatting","Writing effective bullet points","Highlighting academic projects","LinkedIn profile optimisation"] },
  { icon: MessageSquare,title: "Interview Preparation",         desc: "Understand what interviewers look for and learn how to present yourself confidently — covering both technical and non-technical interview formats.",              topics: ["Common HR questions and how to answer them","Structuring your answers clearly","Technical interview approach","Communication and presentation skills"] },
  { icon: Code,         title: "Technical Skill Development",   desc: "Strengthen the technical skills most in demand for your target role. Sessions focus on applied practice rather than passive learning.",                        topics: ["Hands-on coding exercises","Problem-solving approaches","Tool and technology familiarisation","Code review and feedback"] },
  { icon: Users,        title: "Mock Interviews",               desc: "Practice in a simulated interview environment with structured feedback. Mock interviews reduce anxiety and improve performance in real situations.",              topics: ["One-on-one mock interview sessions","Detailed post-interview feedback","Common mistakes and how to avoid them","Repeated practice to build confidence"] },
];

export default function CareerDevelopment() {
  return (
    <>
      <PageHeader title="Career Development" subtitle="Practical support to help you prepare for the job search, perform in interviews, and present yourself professionally." breadcrumb="Career Development" />

      <section className="section-padding" style={{ background: "var(--bg)" }}>
        <div className="section-container">
          <div className="max-w-2xl">
            <SectionHeading title="What Career Development Covers" subtitle="Our career development support is designed to complement our training programmes." />
            <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
              Technical skills alone are rarely sufficient in a competitive job market. Employers also evaluate how candidates communicate, present their background, and handle themselves in interviews.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              These services are available to students enrolled in our programmes, delivered through dedicated sessions, written resources, and one-on-one guidance.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="section-container">
          <SectionHeading title="Our Career Development Services" centered />
          <div className="grid sm:grid-cols-2 gap-5">
            {SERVICES.map(({ icon: Icon, title, desc, topics }) => (
              <div key={title} className="card flex flex-col gap-4">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "rgba(85,65,248,0.15)" }}>
                  <Icon size={20} style={{ color: "var(--accent)" }} />
                </div>
                <h3 className="font-heading font-semibold text-white text-base">{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{desc}</p>
                <ul className="flex flex-col gap-2">
                  {topics.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                      <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: "var(--accent)" }} /> {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: "var(--bg)" }}>
        <div className="section-container">
          <div className="max-w-2xl card">
            <h2 className="font-heading font-semibold text-white text-base mb-3">A note on career support and job outcomes</h2>
            <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--text-muted)" }}>
              Grow More provides career development support to improve your readiness for the job market. This includes resume guidance, interview preparation, mock interviews, and technical skill development.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              While we work to give you the best possible preparation, we do not guarantee job placements or specific employment outcomes.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 border-t text-center" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        <div className="section-container">
          <h2 className="font-heading font-semibold text-white text-2xl mb-3">Ready to invest in your career?</h2>
          <p className="text-sm mb-6 max-w-md mx-auto" style={{ color: "var(--text-muted)" }}>Enrol in one of our programmes to access career development support alongside your training.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/programmes" className="btn-primary">View Programmes</Link>
            <Link to="/contact"    className="btn-secondary">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
