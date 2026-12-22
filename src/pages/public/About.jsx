import { Link } from "react-router-dom";
import { Target, Eye, Heart, BookOpen, Users, Award, Lightbulb } from "lucide-react";
import PageHeader    from "../../components/common/PageHeader";
import SectionHeading from "../../components/common/SectionHeading";

export default function About() {
  return (
    <>
      <PageHeader title="About Grow More" subtitle="Learn who we are, what drives us, and how we approach education and career development." breadcrumb="About Us" />

      <section className="section-padding" style={{ background: "var(--bg)" }}>
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading title="Who We Are" subtitle="Grow More is an education and career development organisation focused on preparing students and fresh graduates for the demands of the professional world." />
              <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
                We work with students across a range of disciplines providing structured programmes that combine learning with real project experience.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                Our programmes are developed in consultation with industry professionals to ensure the skills we teach are directly relevant to current workplace expectations.
              </p>
            </div>
            <div className="card flex flex-col gap-6">
              {[
                { icon: Target, label: "Our Mission", text: "To bridge the gap between academic education and industry expectations by providing practical, mentor-guided training that equips students with skills they can apply from day one." },
                { icon: Eye,    label: "Our Vision",  text: "To be a trusted partner for students, colleges, and employers in building a generation of professionals genuinely prepared for the careers they choose." },
              ].map(({ icon: Icon, label, text }) => (
                <div key={label}>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold mb-2 font-heading" style={{ color: "var(--accent)" }}>
                    <Icon size={15} /> {label}
                  </span>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="section-container">
          <SectionHeading title="Our Approach to Learning" subtitle="Effective learning requires more than attending sessions and reading materials." centered />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[[BookOpen,"Structured Curriculum","Week-by-week plans with clear objectives ensure consistent progress."],[Lightbulb,"Applied Learning","Each concept is reinforced through exercises, projects, and real tasks."],[Users,"Mentor Support","Students work with experienced mentors who provide guidance and reviews."],[Award,"Outcome-Oriented","Every programme ends with a tangible outcome — a project or certification."]].map(([Icon, title, desc]) => (
              <div key={title} className="card">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: "rgba(85,65,248,0.15)" }}>
                  <Icon size={20} style={{ color: "var(--accent)" }} />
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
          <SectionHeading title="Our Values" subtitle="The principles that guide how we work and serve our students." centered />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[[Heart,"Student-First","Every decision is guided by what genuinely benefits the student."],[BookOpen,"Quality Learning","We prioritise depth and practical relevance over breadth and quantity."],[Award,"Transparency","We are clear about what our programmes include and do not include."],[Users,"Collaboration","We work with institutions and industry to create better learning pathways."],[Lightbulb,"Continuous Growth","We update our programmes regularly to stay aligned with industry needs."],[Target,"Accountability","We take responsibility for the quality of learning we deliver."]].map(([Icon, title, desc]) => (
              <div key={title} className="card flex items-start gap-4">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(85,65,248,0.15)" }}>
                  <Icon size={17} style={{ color: "var(--accent)" }} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-white text-sm mb-1">{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
