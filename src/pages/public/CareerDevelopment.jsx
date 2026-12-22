/**
 * CareerDevelopment.jsx
 * Where: src/pages/public/CareerDevelopment.jsx
 */

import { Link } from 'react-router-dom';
import { FileText, MessageSquare, Code, Users } from 'lucide-react';
import PageHeader    from '../../components/common/PageHeader';
import SectionHeading from '../../components/common/SectionHeading';

const services = [
  {
    icon: FileText,
    title: 'Resume and LinkedIn Guidance',
    description:
      'Get structured guidance on building a resume that clearly communicates your skills and experience. We cover formatting, content strategy, and tailoring your resume for specific roles.',
    topics: ['Resume structure and formatting', 'Writing effective bullet points', 'Highlighting academic projects', 'LinkedIn profile optimisation'],
  },
  {
    icon: MessageSquare,
    title: 'Interview Preparation',
    description:
      'Understand what interviewers look for and learn how to present yourself confidently. We cover both technical and non-technical interview formats.',
    topics: ['Common HR questions and how to answer them', 'Structuring your answers clearly', 'Technical interview approach', 'Communication and presentation skills'],
  },
  {
    icon: Code,
    title: 'Technical Skill Development',
    description:
      'Strengthen the technical skills most in demand for your target role. Sessions focus on applied practice rather than passive learning.',
    topics: ['Hands-on coding exercises', 'Problem-solving approaches', 'Tool and technology familiarisation', 'Code review and feedback'],
  },
  {
    icon: Users,
    title: 'Mock Interviews',
    description:
      'Practice in a simulated interview environment with structured feedback. Mock interviews help reduce anxiety and improve your performance in real situations.',
    topics: ['One-on-one mock interview sessions', 'Detailed post-interview feedback', 'Common mistakes and how to avoid them', 'Repeated practice to build confidence'],
  },
];

function CareerDevelopment() {
  return (
    <>
      <PageHeader
        title="Career Development"
        subtitle="Practical support to help you prepare for the job search, perform in interviews, and present yourself professionally."
        breadcrumb="Career Development"
      />

      {/* Intro */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="max-w-2xl">
            <SectionHeading
              title="What Career Development at Grow More Covers"
              subtitle="Our career development support is designed to complement our training programmes."
            />
            <p className="text-sm text-neutral-600 leading-relaxed mb-4">
              Technical skills alone are rarely sufficient in a competitive job market. Employers
              also evaluate how candidates communicate, present their background, and handle
              themselves in interviews. Grow More's career development services address these
              areas directly.
            </p>
            <p className="text-sm text-neutral-600 leading-relaxed">
              These services are available to students enrolled in our programmes and are
              delivered through dedicated sessions, written resources, and one-on-one guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-neutral-50">
        <div className="section-container">
          <SectionHeading title="Our Career Development Services" centered />
          <div className="grid sm:grid-cols-2 gap-6">
            {services.map(({ icon: Icon, title, description, topics }) => (
              <div key={title} className="bg-white border border-neutral-200 rounded-lg p-6">
                <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50 mb-4">
                  <Icon size={20} className="text-blue-700" />
                </span>
                <h3 className="text-base font-semibold text-neutral-800 mb-3">{title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed mb-4">{description}</p>
                <ul className="flex flex-col gap-2">
                  {topics.map((t) => (
                    <li key={t} className="flex items-start gap-2 text-sm text-neutral-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Note on placements */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="max-w-2xl bg-neutral-50 border border-neutral-200 rounded-lg p-7">
            <h2 className="text-base font-semibold text-neutral-800 mb-3">
              A note on career support and job outcomes
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed mb-3">
              Grow More provides career development support to improve your readiness for the
              job market. This includes resume guidance, interview preparation, mock interviews,
              and technical skill development sessions.
            </p>
            <p className="text-sm text-neutral-600 leading-relaxed">
              While we work to give you the best possible preparation, we do not guarantee job
              placements or specific employment outcomes. Your results will depend on your
              effort, consistency, and the conditions of the job market.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-neutral-50 border-t border-neutral-200 py-12">
        <div className="section-container text-center">
          <h2 className="text-xl font-semibold text-neutral-800 mb-3">Ready to invest in your career?</h2>
          <p className="text-sm text-neutral-500 mb-6 max-w-md mx-auto">
            Enrol in one of our programmes to access career development support alongside your training.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/programmes" className="btn-primary">View Programmes</Link>
            <Link to="/contact"    className="btn-secondary">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default CareerDevelopment;
