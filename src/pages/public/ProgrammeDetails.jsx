/**
 * ProgrammeDetails.jsx
 * What: Detailed view of a single internship programme.
 * Why:  Gives prospective applicants all the information they need
 *       before applying — objectives, structure, project, certificate criteria.
 * Where: src/pages/public/ProgrammeDetails.jsx
 * How:  Reads the :id param from the URL and finds the matching programme
 *       in the static data file.
 */

import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Clock, Tag, ArrowLeft, ArrowRight } from 'lucide-react';
import { programmes } from '../../data/programmes';
import PageHeader      from '../../components/common/PageHeader';

function ProgrammeDetails() {
  const { id } = useParams();

  // Find the programme by its id
  const programme = programmes.find((p) => p.id === id);

  // Show a friendly message if the programme is not found
  if (!programme) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4 px-4">
        <h2 className="text-xl font-semibold text-neutral-700">Programme Not Found</h2>
        <p className="text-sm text-neutral-500">
          The programme you are looking for does not exist or the link may be incorrect.
        </p>
        <Link to="/programmes" className="btn-primary">
          Back to Programmes
        </Link>
      </div>
    );
  }

  const {
    title, category, duration, fee, eligibility,
    overview, learningObjectives, skills,
    trainingStructure, projectInfo, certificateCriteria,
  } = programme;

  return (
    <>
      <PageHeader
        title={title}
        subtitle={`${category}  ·  ${duration}  ·  ${fee}`}
        breadcrumb={title}
      />

      <section className="section-padding bg-white">
        <div className="section-container">
          {/* Back link */}
          <Link
            to="/programmes"
            className="inline-flex items-center gap-1.5 text-sm text-blue-700 hover:underline mb-8"
          >
            <ArrowLeft size={14} /> Back to Programmes
          </Link>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main content */}
            <div className="lg:col-span-2 flex flex-col gap-10">
              {/* Overview */}
              <div>
                <h2 className="text-lg font-semibold text-neutral-800 mb-3">Programme Overview</h2>
                <p className="text-sm text-neutral-600 leading-relaxed">{overview}</p>
              </div>

              {/* Learning Objectives */}
              <div>
                <h2 className="text-lg font-semibold text-neutral-800 mb-4">Learning Objectives</h2>
                <ul className="flex flex-col gap-2.5">
                  {learningObjectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-neutral-700">
                      <CheckCircle size={15} className="text-blue-600 mt-0.5 shrink-0" />
                      {obj}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Training Structure */}
              <div>
                <h2 className="text-lg font-semibold text-neutral-800 mb-4">Training Structure</h2>
                <div className="border border-neutral-200 rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-neutral-50 border-b border-neutral-200">
                        <th className="text-left px-4 py-3 font-medium text-neutral-700 w-32">Period</th>
                        <th className="text-left px-4 py-3 font-medium text-neutral-700">Topic</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {trainingStructure.map(({ week, topic }) => (
                        <tr key={week} className="hover:bg-neutral-50 transition-colors">
                          <td className="px-4 py-3 text-neutral-500 whitespace-nowrap">{week}</td>
                          <td className="px-4 py-3 text-neutral-700">{topic}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Project */}
              <div>
                <h2 className="text-lg font-semibold text-neutral-800 mb-3">Project Work</h2>
                <p className="text-sm text-neutral-600 leading-relaxed">{projectInfo}</p>
              </div>

              {/* Certificate Criteria */}
              <div>
                <h2 className="text-lg font-semibold text-neutral-800 mb-3">Certificate Completion Criteria</h2>
                <p className="text-sm text-neutral-600 leading-relaxed">{certificateCriteria}</p>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="flex flex-col gap-5">
              {/* Programme Info Card */}
              <div className="border border-neutral-200 rounded-lg p-6">
                <h3 className="text-sm font-semibold text-neutral-700 mb-4">Programme Details</h3>
                <div className="flex flex-col gap-3 text-sm">
                  <div className="flex items-center gap-2 text-neutral-600">
                    <Clock size={15} className="text-neutral-400 shrink-0" />
                    <span>Duration: <strong className="text-neutral-800">{duration}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600">
                    <Tag size={15} className="text-neutral-400 shrink-0" />
                    <span>Programme Fee: <strong className="text-neutral-800">{fee}</strong></span>
                  </div>
                  <div className="pt-2 border-t border-neutral-100">
                    <p className="text-neutral-500 text-xs mb-1 font-medium">Eligibility</p>
                    <p className="text-neutral-700">{eligibility}</p>
                  </div>
                </div>
              </div>

              {/* Skills Card */}
              <div className="border border-neutral-200 rounded-lg p-6">
                <h3 className="text-sm font-semibold text-neutral-700 mb-4">Skills Covered</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 bg-neutral-100 text-neutral-700 text-xs rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA Card */}
              <div className="bg-blue-700 rounded-lg p-6">
                <h3 className="text-sm font-semibold text-white mb-2">Ready to apply?</h3>
                <p className="text-xs text-blue-200 leading-relaxed mb-4">
                  Register on Grow More to apply for this programme. Our team will
                  confirm your enrolment within 2–3 working days.
                </p>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 w-full justify-center px-4 py-2.5 bg-white text-blue-700 text-sm font-medium rounded-md hover:bg-blue-50 transition-colors"
                >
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

export default ProgrammeDetails;
