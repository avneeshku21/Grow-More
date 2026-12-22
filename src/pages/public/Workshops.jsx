/**
 * Workshops.jsx
 * Where: src/pages/public/Workshops.jsx
 */

import { useState } from 'react';
import { Calendar, Clock, CheckCircle } from 'lucide-react';
import PageHeader    from '../../components/common/PageHeader';
import SectionHeading from '../../components/common/SectionHeading';

const workshops = [
  {
    id: 1,
    title: 'Resume Writing and LinkedIn Profile Optimisation',
    date: 'Upcoming — January 2025',
    duration: '3 Hours',
    format: 'Online',
    description:
      'A practical workshop covering how to structure a resume, write effective bullet points, and build a compelling LinkedIn profile for a student or fresh graduate.',
    topics: ['Resume structure for freshers', 'Writing measurable achievements', 'LinkedIn headline and summary', 'Portfolio links and certifications'],
  },
  {
    id: 2,
    title: 'Introduction to Git and GitHub',
    date: 'Upcoming — January 2025',
    duration: '2.5 Hours',
    format: 'Online',
    description:
      'Learn version control fundamentals using Git and GitHub. This workshop is designed for students who are new to source control and want to manage their code projects professionally.',
    topics: ['What is version control?', 'Git commands: init, add, commit, push', 'Branching and merging', 'Contributing to a repository'],
  },
  {
    id: 3,
    title: 'Communication Skills for Technical Interviews',
    date: 'Upcoming — February 2025',
    duration: '3 Hours',
    format: 'Online',
    description:
      'Focuses on how to communicate clearly and confidently in technical interviews — from explaining your thought process to answering HR questions effectively.',
    topics: ['Thinking out loud during problem-solving', 'Structuring answers to HR questions', 'Handling unfamiliar questions', 'Common mistakes in interviews'],
  },
  {
    id: 4,
    title: 'Introduction to Cloud Computing',
    date: 'Upcoming — February 2025',
    duration: '3 Hours',
    format: 'Online',
    description:
      'An introductory session on what cloud computing is, why it matters, and how AWS services work at a high level. Suitable for students with no prior cloud experience.',
    topics: ['Cloud service models: IaaS, PaaS, SaaS', 'AWS overview: EC2, S3, IAM', 'Real-world cloud use cases', 'Getting started with AWS Free Tier'],
  },
  {
    id: 5,
    title: 'Python for Beginners: First Steps',
    date: 'Upcoming — March 2025',
    duration: '4 Hours',
    format: 'Online',
    description:
      'A beginner-friendly hands-on session that walks through Python fundamentals — variables, control flow, functions, and a small final exercise.',
    topics: ['Setting up Python', 'Variables and data types', 'Conditionals and loops', 'Writing your first Python function'],
  },
  {
    id: 6,
    title: 'Understanding Agile and Scrum',
    date: 'Upcoming — March 2025',
    duration: '2 Hours',
    format: 'Online',
    description:
      'An overview of Agile methodology and the Scrum framework as used in software development teams. Practical for any student entering a tech or product role.',
    topics: ['What is Agile?', 'Scrum roles and ceremonies', 'Sprint planning and retrospectives', 'Tools used in Agile teams'],
  },
];

function Workshops() {
  const [enquirySent, setEnquirySent] = useState(null);

  return (
    <>
      <PageHeader
        title="Workshops and Events"
        subtitle="Short, focused sessions on topics that help you grow professionally and technically."
        breadcrumb="Workshops"
      />

      {/* Intro */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="max-w-2xl">
            <SectionHeading
              title="About Our Workshops"
              subtitle="Workshops at Grow More are focused, practical sessions on specific topics relevant to students and early-career professionals."
            />
            <p className="text-sm text-neutral-600 leading-relaxed">
              Unlike full programmes, workshops are shorter events you can attend without
              long-term commitment. They are ideal for filling a specific knowledge gap,
              exploring a new topic, or preparing for a job search activity.
            </p>
          </div>
        </div>
      </section>

      {/* Workshop list */}
      <section className="section-padding bg-neutral-50">
        <div className="section-container">
          <SectionHeading title="Upcoming Workshops" />
          <div className="flex flex-col gap-5">
            {workshops.map((w) => (
              <div key={w.id} className="bg-white border border-neutral-200 rounded-lg p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-neutral-800 mb-2">{w.title}</h3>
                    <div className="flex flex-wrap gap-4 text-xs text-neutral-500 mb-3">
                      <span className="flex items-center gap-1.5"><Calendar size={12} />{w.date}</span>
                      <span className="flex items-center gap-1.5"><Clock size={12} />{w.duration}</span>
                      <span className="px-2 py-0.5 bg-neutral-100 rounded">{w.format}</span>
                    </div>
                    <p className="text-sm text-neutral-500 leading-relaxed mb-4">{w.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {w.topics.map((t) => (
                        <span key={t} className="flex items-center gap-1 text-xs text-neutral-600">
                          <CheckCircle size={11} className="text-blue-500" /> {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="sm:shrink-0">
                    {enquirySent === w.id ? (
                      <span className="inline-flex items-center gap-1.5 text-sm text-green-700 bg-green-50 px-3 py-2 rounded-md">
                        <CheckCircle size={14} /> Enquiry sent
                      </span>
                    ) : (
                      <button
                        onClick={() => setEnquirySent(w.id)}
                        className="btn-secondary text-sm"
                      >
                        Register Interest
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-neutral-400 mt-4">
            * Workshop dates are indicative. Final dates will be confirmed closer to the event.
          </p>
        </div>
      </section>
    </>
  );
}

export default Workshops;
