import { Link } from "react-router-dom";
import { CheckCircle, Clock, Calendar, Layers } from "lucide-react";
import PageHeader    from "../../components/common/PageHeader";
import SectionHeading from "../../components/common/SectionHeading";

const PROGRAMMES = [
  { title: "Full Stack Web Development", duration: "4-6 Weeks", description: "Covers HTML, CSS, JavaScript, React.js, and Node.js. Students build a complete web application as the final project.", skills: ["HTML & CSS","JavaScript","React.js","Node.js","REST APIs"] },
  { title: "Python and Data Analysis",   duration: "4 Weeks",   description: "Introduces Python programming with a focus on data handling, analysis, and basic visualisation using real datasets.",  skills: ["Python","Pandas","NumPy","Matplotlib","SQL Basics"] },
  { title: "Digital Marketing Essentials",duration:"3-4 Weeks", description: "Covers SEO, content strategy, social media marketing, and Google Analytics with practical campaign exercises.",         skills: ["SEO","Content Writing","Google Ads","Analytics"] },
  { title: "UI/UX Design with Figma",    duration: "4 Weeks",   description: "Teaches user research, wireframing, and high-fidelity UI design using Figma. Students design a complete mobile app.",    skills: ["Figma","Wireframing","Prototyping","User Research"] },
];

export default function SummerTraining() {
  return (
    <>
      <PageHeader title="Summer Training" subtitle="Make your semester break productive with structured, project-based summer training." breadcrumb="Summer Training" />

      <section className="section-padding" style={{ background: "var(--bg)" }}>
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading title="What is Summer Training?" subtitle="Intensive, short-duration courses designed specifically for the semester break." />
              <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-muted)" }}>
                Summer training provides a structured daily schedule, guided project work, and focused mentorship over a compact 4–6 week period. The goal is to produce a tangible portfolio output in limited time.
              </p>
              <ul className="flex flex-col gap-3">
                {["Structured daily schedule with clear objectives","Guided project work reviewed by mentors","Focus on practical skills over theory","Certificate issued on successful completion"].map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-muted)" }}>
                    <CheckCircle size={14} style={{ color: "var(--accent)", marginTop: 2, flexShrink: 0 }} /> {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[[Clock,"Duration","3-6 Weeks"],[Calendar,"Schedule","Daily Sessions"],[Layers,"Format","Online / Hybrid"],[CheckCircle,"Certificate","On Completion"]].map(([Icon, label, value]) => (
                <div key={label} className="card">
                  <Icon size={20} style={{ color: "var(--accent)", marginBottom: 12 }} />
                  <p className="text-xs mb-1" style={{ color: "var(--text-muted)" }}>{label}</p>
                  <p className="text-sm font-medium text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="section-container">
          <SectionHeading title="Available Summer Training Programmes" subtitle="Choose a programme that aligns with your academic background and career interests." centered />
          <div className="grid sm:grid-cols-2 gap-5">
            {PROGRAMMES.map((prog) => (
              <div key={prog.title} className="card">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-heading font-semibold text-white text-base">{prog.title}</h3>
                  <span className="text-xs whitespace-nowrap rounded px-2 py-0.5 shrink-0" style={{ background: "rgba(123,108,246,0.12)", color: "var(--accent)" }}>{prog.duration}</span>
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>{prog.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {prog.skills.map((s) => <span key={s} className="px-2 py-0.5 rounded text-xs" style={{ background: "rgba(255,255,255,0.05)", color: "var(--text-muted)" }}>{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: "var(--bg)" }}>
        <div className="section-container">
          <SectionHeading title="How Project-Based Training Works" centered />
          <div className="grid sm:grid-cols-3 gap-5">
            {[["01","Learn the Concepts","Attend daily sessions that introduce the core skills and tools of your chosen programme."],["02","Work on Your Project","Apply what you learn by building a real project, guided by your mentor throughout."],["03","Present and Certify","Submit your completed project for review and earn your programme certificate."]].map(([step, title, desc]) => (
              <div key={step} className="card">
                <span className="font-heading font-bold text-5xl block mb-4 leading-none select-none" style={{ color: "rgba(123,108,246,0.15)" }}>{step}</span>
                <h3 className="font-heading font-semibold text-white text-sm mb-2">{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 border-t text-center" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        <div className="section-container">
          <h2 className="font-heading font-semibold text-white text-2xl mb-3">Interested in Summer Training?</h2>
          <p className="text-sm mb-6 max-w-md mx-auto" style={{ color: "var(--text-muted)" }}>Register or send an enquiry to find out about current and upcoming summer training batches.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/register" className="btn-primary">Register Now</Link>
            <Link to="/contact"  className="btn-secondary">Send Enquiry</Link>
          </div>
        </div>
      </section>
    </>
  );
}
