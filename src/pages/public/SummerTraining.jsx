/**
 * SummerTraining.jsx
 * Where: src/pages/public/SummerTraining.jsx
 */

import { Link } from 'react-router-dom';
import { CheckCircle, Clock, Calendar, Layers } from 'lucide-react';
import PageHeader    from '../../components/common/PageHeader';
import SectionHeading from '../../components/common/SectionHeading';

const trainingProgrammes = [
  {
    title: 'Full Stack Web Development',
    duration: '4–6 Weeks',
    description:
      'Covers HTML, CSS, JavaScript, React.js, and Node.js. Students build a complete web application as the final project.',
    skills: ['HTML & CSS', 'JavaScript', 'React.js', 'Node.js', 'REST APIs'],
  },
  {
    title: 'Python and Data Analysis',
    duration: '4 Weeks',
    description:
      'Introduces Python programming with a focus on data handling, analysis, and basic visualisation using real datasets.',
    skills: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'SQL Basics'],
  },
  {
    title: 'Digital Marketing Essentials',
    duration: '3–4 Weeks',
    description:
      'Covers SEO, content strategy, social media marketing, and Google Analytics with practical campaign exercises.',
    skills: ['SEO', 'Content Writing', 'Google Ads', 'Analytics'],
  },
  {
    title: 'UI/UX Design with Figma',
    duration: '4 Weeks',
    description:
      'Teaches user research, wireframing, and high-fidelity UI design using Figma. Students design a complete mobile app.',
    skills: ['Figma', 'Wireframing', 'Prototyping', 'User Research'],
  },
];

function SummerTraining() {
  return (
    <>
      <PageHeader
        title="Summer Training"
        subtitle="Make your semester break productive with structured, project-based summer training."
        breadcrumb="Summer Training"
      />

      {/* What it is */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <SectionHeading
                title="What is Summer Training?"
                subtitle="Summer training programmes at Grow More are intensive, short-duration courses designed specifically for the semester break."
              />
              <p className="text-sm text-neutral-600 leading-relaxed mb-5">
                Rather than a standard internship, summer training provides a structured
                daily schedule, guided project work, and focused mentorship over a compact
                4–6 week period. The goal is to make the most of limited time while
                producing a tangible output you can include in your portfolio.
              </p>
              <ul className="flex flex-col gap-3">
                {[
                  'Structured daily schedule with clear objectives',
                  'Guided project work reviewed by mentors',
                  'Focus on practical skills over theory',
                  'Certificate issued on successful completion',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-neutral-700">
                    <CheckCircle size={15} className="text-blue-600 mt-0.5 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Clock,    label: 'Duration',      value: '3–6 Weeks' },
                { icon: Calendar, label: 'Schedule',      value: 'Daily Sessions' },
                { icon: Layers,   label: 'Format',        value: 'Online / Hybrid' },
                { icon: CheckCircle, label: 'Certificate', value: 'On Completion' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-neutral-50 border border-neutral-200 rounded-lg p-5">
                  <Icon size={20} className="text-blue-700 mb-3" />
                  <p className="text-xs text-neutral-500 mb-1">{label}</p>
                  <p className="text-sm font-medium text-neutral-800">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Available programmes */}
      <section className="section-padding bg-neutral-50">
        <div className="section-container">
          <SectionHeading
            title="Available Summer Training Programmes"
            subtitle="Choose a programme that aligns with your academic background and career interests."
            centered
          />
          <div className="grid sm:grid-cols-2 gap-6">
            {trainingProgrammes.map((prog) => (
              <div key={prog.title} className="bg-white border border-neutral-200 rounded-lg p-6">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-base font-semibold text-neutral-800">{prog.title}</h3>
                  <span className="text-xs text-neutral-500 whitespace-nowrap border border-neutral-200 rounded px-2 py-0.5">
                    {prog.duration}
                  </span>
                </div>
                <p className="text-sm text-neutral-500 leading-relaxed mb-4">{prog.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {prog.skills.map((s) => (
                    <span key={s} className="px-2 py-0.5 bg-neutral-100 text-neutral-600 text-xs rounded">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <SectionHeading title="How Project-Based Training Works" centered />
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { step: '01', title: 'Learn the Concepts', desc: 'Attend daily sessions that introduce the core skills and tools of your chosen programme.' },
              { step: '02', title: 'Work on Your Project', desc: 'Apply what you learn by building a real project, guided by your mentor throughout the process.' },
              { step: '03', title: 'Present and Certify', desc: 'Submit your completed project for review and earn your programme certificate.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="border border-neutral-200 rounded-lg p-6">
                <span className="text-4xl font-bold text-neutral-100 block mb-3">{step}</span>
                <h3 className="text-sm font-semibold text-neutral-800 mb-2">{title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-neutral-50 border-t border-neutral-200 py-12">
        <div className="section-container text-center">
          <h2 className="text-xl font-semibold text-neutral-800 mb-3">Interested in Summer Training?</h2>
          <p className="text-sm text-neutral-500 mb-6 max-w-md mx-auto">
            Register on Grow More or send us an enquiry to find out about current and upcoming summer training batches.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/register" className="btn-primary">Register Now</Link>
            <Link to="/contact"  className="btn-secondary">Send Enquiry</Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default SummerTraining;
