/**
 * About.jsx
 * What: Company information page — who Grow More is, mission, vision, values.
 * Where: src/pages/public/About.jsx
 */

import PageHeader    from '../../components/common/PageHeader';
import SectionHeading from '../../components/common/SectionHeading';
import { Target, Eye, Heart, BookOpen, Users, Award, Lightbulb } from 'lucide-react';

function About() {
  return (
    <>
      <PageHeader
        title="About Grow More"
        subtitle="Learn who we are, what drives us, and how we approach education and career development."
        breadcrumb="About Us"
      />

      {/* Company Introduction */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                title="Who We Are"
                subtitle="Grow More is an education and career development organisation focused on preparing students and fresh graduates for the demands of the professional world."
              />
              <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                We work with students across a range of disciplines — technology, business,
                design, and more — providing structured programmes that combine learning with
                real project experience.
              </p>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Our programmes are developed in consultation with industry professionals to
                ensure the skills we teach are directly relevant to current workplace
                expectations. Rather than simply teaching concepts, we focus on application
                and practical outcomes.
              </p>
            </div>
            <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-8 flex flex-col gap-5">
              <div>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 mb-2">
                  <Target size={16} /> Our Mission
                </span>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  To bridge the gap between academic education and industry expectations by
                  providing practical, mentor-guided training that equips students with
                  skills they can apply from their first day at work.
                </p>
              </div>
              <div className="border-t border-neutral-200 pt-5">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-blue-700 mb-2">
                  <Eye size={16} /> Our Vision
                </span>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  To be a trusted partner for students, colleges, and employers in building
                  a generation of professionals who are genuinely prepared for the careers
                  they choose to pursue.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="section-padding bg-neutral-50">
        <div className="section-container">
          <SectionHeading
            title="Our Approach to Learning"
            subtitle="We believe effective learning requires more than attending sessions and reading materials."
            centered
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: BookOpen,   title: 'Structured Curriculum',    desc: 'Week-by-week plans with clear objectives ensure consistent progress.' },
              { icon: Lightbulb,  title: 'Applied Learning',         desc: 'Each concept is reinforced through exercises, projects, and real tasks.' },
              { icon: Users,      title: 'Mentor Support',           desc: 'Students work with experienced mentors who provide ongoing guidance and reviews.' },
              { icon: Award,      title: 'Outcome-Oriented',         desc: 'Every programme ends with a tangible outcome — a project, a portfolio piece, or a certification.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white border border-neutral-200 rounded-lg p-6">
                <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50 mb-4">
                  <Icon size={20} className="text-blue-700" />
                </span>
                <h3 className="text-sm font-semibold text-neutral-800 mb-2">{title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <SectionHeading
            title="Our Values"
            subtitle="The principles that guide how we work and how we serve our students."
            centered
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Heart,     title: 'Student-First',    desc: 'Every decision we make is guided by what genuinely benefits the student.' },
              { icon: BookOpen,  title: 'Quality Learning', desc: 'We prioritise depth and practical relevance over breadth and quantity.' },
              { icon: Award,     title: 'Transparency',     desc: 'We are clear about what our programmes include and what they do not.' },
              { icon: Users,     title: 'Collaboration',    desc: 'We work with institutions and industry to create better learning pathways.' },
              { icon: Lightbulb, title: 'Continuous Growth',desc: 'We update our programmes regularly to stay aligned with industry needs.' },
              { icon: Target,    title: 'Accountability',   desc: 'We take responsibility for the quality of learning we deliver.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-4 p-5 border border-neutral-200 rounded-lg">
                <span className="flex-shrink-0 w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Icon size={18} className="text-blue-700" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-neutral-800 mb-1">{title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
