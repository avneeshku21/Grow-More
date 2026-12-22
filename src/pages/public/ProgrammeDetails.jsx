import { useParams, Link } from "react-router-dom";
import { CheckCircle, Clock, Tag, ArrowLeft, ArrowRight } from "lucide-react";
import { programmes } from "../../data/programmes";
import PageHeader from "../../components/common/PageHeader";

export default function ProgrammeDetails() {
  const { id } = useParams();
  const programme = programmes.find((p) => p.id === id);

  if (!programme) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4 px-4">
        <h2 className="font-heading text-xl font-semibold text-white">Programme Not Found</h2>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>The programme you are looking for does not exist.</p>
        <Link to="/programmes" className="btn-primary">Back to Programmes</Link>
      </div>
    );
  }

  const { title, category, duration, fee, eligibility, overview, learningObjectives, skills, trainingStructure, projectInfo, certificateCriteria } = programme;

  return (
    <>
      <PageHeader title={title} subtitle={`${category}  ·  ${duration}  ·  ${fee}`} breadcrumb={title} />

      <section className="section-padding" style={{ background: "var(--bg)" }}>
        <div className="section-container">
          <Link to="/programmes" className="inline-flex items-center gap-1.5 text-sm mb-8 transition-colors" style={{ color: "var(--accent)" }} onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--accent)")}>
            <ArrowLeft size={14} /> Back to Programmes
          </Link>

          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 flex flex-col gap-10">
              {/* Overview */}
              <div>
                <h2 className="font-heading font-semibold text-white text-xl mb-3">Programme Overview</h2>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{overview}</p>
              </div>

              {/* Objectives */}
              <div>
                <h2 className="font-heading font-semibold text-white text-xl mb-4">Learning Objectives</h2>
                <ul className="flex flex-col gap-2.5">
                  {learningObjectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-muted)" }}>
                      <CheckCircle size={14} style={{ color: "var(--accent)", marginTop: 2, flexShrink: 0 }} /> {obj}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Training structure */}
              <div>
                <h2 className="font-heading font-semibold text-white text-xl mb-4">Training Structure</h2>
                <div className="rounded-[16px] border overflow-hidden" style={{ borderColor: "var(--border)" }}>
                  <table className="w-full text-sm">
                    <thead>
                      <tr style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)" }}>
                        <th className="text-left px-4 py-3 font-medium w-32" style={{ color: "var(--text-muted)" }}>Period</th>
                        <th className="text-left px-4 py-3 font-medium"      style={{ color: "var(--text-muted)" }}>Topic</th>
                      </tr>
                    </thead>
                    <tbody>
                      {trainingStructure.map(({ week, topic }) => (
                        <tr key={week} style={{ borderBottom: "1px solid var(--border)" }} className="last:border-b-0">
                          <td className="px-4 py-3 whitespace-nowrap" style={{ color: "var(--text-muted)" }}>{week}</td>
                          <td className="px-4 py-3 text-white">{topic}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Project */}
              <div>
                <h2 className="font-heading font-semibold text-white text-xl mb-3">Project Work</h2>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{projectInfo}</p>
              </div>

              {/* Certificate */}
              <div>
                <h2 className="font-heading font-semibold text-white text-xl mb-3">Certificate Criteria</h2>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{certificateCriteria}</p>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="flex flex-col gap-5">
              <div className="card">
                <h3 className="font-heading font-semibold text-white text-sm mb-4">Programme Details</h3>
                <div className="flex flex-col gap-3 text-sm">
                  <span className="flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
                    <Clock size={14} style={{ color: "var(--accent)", flexShrink: 0 }} />
                    Duration: <strong className="text-white ml-1">{duration}</strong>
                  </span>
                  <span className="flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
                    <Tag size={14} style={{ color: "var(--accent)", flexShrink: 0 }} />
                    Fee: <strong className="text-white ml-1">{fee}</strong>
                  </span>
                  <div className="pt-3 border-t" style={{ borderColor: "var(--border)" }}>
                    <p className="text-xs mb-1 font-medium" style={{ color: "var(--text-muted)" }}>Eligibility</p>
                    <p className="text-white text-sm">{eligibility}</p>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="font-heading font-semibold text-white text-sm mb-4">Skills Covered</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded text-xs" style={{ background: "rgba(123,108,246,0.12)", color: "var(--accent)" }}>{s}</span>
                  ))}
                </div>
              </div>

              <div className="rounded-[16px] p-6" style={{ background: "var(--primary)" }}>
                <h3 className="font-heading font-semibold text-white text-sm mb-2">Ready to apply?</h3>
                <p className="text-xs leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.7)" }}>
                  Register to apply for this programme. Our team will confirm your enrolment within 2–3 working days.
                </p>
                <Link to="/register" className="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 bg-white text-sm font-medium rounded-lg transition-colors hover:bg-blue-50" style={{ color: "var(--primary)" }}>
                  Apply Now <ArrowRight size={14} />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
