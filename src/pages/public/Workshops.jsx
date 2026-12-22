import { useState } from "react";
import { Calendar, Clock, CheckCircle } from "lucide-react";
import PageHeader    from "../../components/common/PageHeader";
import SectionHeading from "../../components/common/SectionHeading";

const WORKSHOPS = [
  { id:1, title:"Resume Writing and LinkedIn Profile Optimisation", date:"Upcoming — January 2025",  duration:"3 Hours",   format:"Online", desc:"A practical workshop covering how to structure a resume, write effective bullet points, and build a compelling LinkedIn profile.",                        topics:["Resume structure for freshers","Writing measurable achievements","LinkedIn headline and summary","Portfolio links and certifications"] },
  { id:2, title:"Introduction to Git and GitHub",                   date:"Upcoming — January 2025",  duration:"2.5 Hours", format:"Online", desc:"Learn version control fundamentals using Git and GitHub. Designed for students new to source control.",                                                   topics:["What is version control?","Git commands: init, add, commit, push","Branching and merging","Contributing to a repository"] },
  { id:3, title:"Communication Skills for Technical Interviews",    date:"Upcoming — February 2025", duration:"3 Hours",   format:"Online", desc:"Focuses on how to communicate clearly in technical interviews — from explaining thought processes to answering HR questions.",                           topics:["Thinking out loud during problem-solving","Structuring answers to HR questions","Handling unfamiliar questions","Common mistakes in interviews"] },
  { id:4, title:"Introduction to Cloud Computing",                  date:"Upcoming — February 2025", duration:"3 Hours",   format:"Online", desc:"An introductory session on cloud computing concepts and AWS services at a high level. Suitable for students with no prior cloud experience.",           topics:["Cloud service models: IaaS, PaaS, SaaS","AWS overview: EC2, S3, IAM","Real-world cloud use cases","Getting started with AWS Free Tier"] },
  { id:5, title:"Python for Beginners: First Steps",                date:"Upcoming — March 2025",    duration:"4 Hours",   format:"Online", desc:"A beginner-friendly hands-on session walking through Python fundamentals — variables, control flow, functions, and a small final exercise.",              topics:["Setting up Python","Variables and data types","Conditionals and loops","Writing your first Python function"] },
  { id:6, title:"Understanding Agile and Scrum",                    date:"Upcoming — March 2025",    duration:"2 Hours",   format:"Online", desc:"An overview of Agile methodology and the Scrum framework as used in software development teams. Practical for any student entering a tech or product role.", topics:["What is Agile?","Scrum roles and ceremonies","Sprint planning and retrospectives","Tools used in Agile teams"] },
];

export default function Workshops() {
  const [enquirySent, setEnquirySent] = useState(null);

  return (
    <>
      <PageHeader title="Workshops and Events" subtitle="Short, focused sessions on topics that help you grow professionally and technically." breadcrumb="Workshops" />

      <section className="section-padding" style={{ background: "var(--bg)" }}>
        <div className="section-container">
          <div className="max-w-2xl mb-12">
            <SectionHeading title="About Our Workshops" subtitle="Workshops at Grow More are focused, practical sessions on specific topics relevant to students and early-career professionals." />
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Unlike full programmes, workshops are shorter events you can attend without long-term commitment — ideal for filling a specific knowledge gap or exploring a new topic.
            </p>
          </div>

          <SectionHeading title="Upcoming Workshops" />
          <div className="flex flex-col gap-5">
            {WORKSHOPS.map((w) => (
              <div key={w.id} className="card">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold text-white text-base mb-2">{w.title}</h3>
                    <div className="flex flex-wrap gap-4 text-xs mb-3" style={{ color: "var(--text-muted)" }}>
                      <span className="flex items-center gap-1.5"><Calendar size={12} style={{ color: "var(--accent)" }} /> {w.date}</span>
                      <span className="flex items-center gap-1.5"><Clock    size={12} style={{ color: "var(--accent)" }} /> {w.duration}</span>
                      <span className="px-2 py-0.5 rounded text-xs" style={{ background: "rgba(123,108,246,0.12)", color: "var(--accent)" }}>{w.format}</span>
                    </div>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>{w.desc}</p>
                    <div className="flex flex-wrap gap-3">
                      {w.topics.map((t) => (
                        <span key={t} className="flex items-center gap-1 text-xs" style={{ color: "var(--text-muted)" }}>
                          <CheckCircle size={11} style={{ color: "var(--accent)" }} /> {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="sm:shrink-0">
                    {enquirySent === w.id ? (
                      <span className="inline-flex items-center gap-1.5 text-sm px-3 py-2 rounded-lg" style={{ background: "rgba(85,65,248,0.15)", color: "var(--accent)" }}>
                        <CheckCircle size={13} /> Registered
                      </span>
                    ) : (
                      <button onClick={() => setEnquirySent(w.id)} className="btn-secondary text-sm">Register Interest</button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs mt-4" style={{ color: "rgba(160,160,172,0.5)" }}>* Workshop dates are indicative and subject to confirmation.</p>
        </div>
      </section>
    </>
  );
}
