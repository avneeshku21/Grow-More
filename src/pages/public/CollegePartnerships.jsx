/**
 * CollegePartnerships.jsx
 * Where: src/pages/public/CollegePartnerships.jsx
 */

import { CheckCircle, Building2, Users, Award, MessageSquare } from 'lucide-react';
import PageHeader    from '../../components/common/PageHeader';
import SectionHeading from '../../components/common/SectionHeading';
import ContactForm    from '../../components/common/ContactForm';

const extraFields = [
  { name: 'institution', label: 'Institution Name', required: true, placeholder: 'Your college or university name' },
  { name: 'designation', label: 'Your Designation', required: false, placeholder: 'e.g. Training & Placement Officer' },
];

function CollegePartnerships() {
  return (
    <>
      <PageHeader
        title="College Partnerships"
        subtitle="Partner with Grow More to bring structured training, workshops, and career development support to your students."
        breadcrumb="College Partnerships"
      />

      {/* Intro */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="max-w-2xl">
            <SectionHeading
              title="Why Partner with Grow More?"
              subtitle="Grow More works directly with colleges and universities to extend practical learning opportunities to their students."
            />
            <p className="text-sm text-neutral-600 leading-relaxed mb-4">
              Many students do not have access to structured industry-relevant training within
              their academic schedule. By partnering with Grow More, your institution can
              provide students with organised programmes, expert-led workshops, and career
              development support that complements their coursework.
            </p>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Partnerships are flexible — we can work with your institution to design a
              programme that fits your calendar, student profile, and goals.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-neutral-50">
        <div className="section-container">
          <SectionHeading title="Benefits for Your Institution" centered />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Building2,      title: 'Structured Student Training',    desc: 'Provide students with organised training programmes on current, in-demand skills.' },
              { icon: Users,          title: 'Expert-Led Workshops',           desc: 'Bring focused workshops on topics like resume writing, Git, cloud computing, and more to your campus.' },
              { icon: Award,          title: 'Verifiable Certificates',        desc: 'Students completing programmes receive verifiable digital certificates they can share with employers.' },
              { icon: MessageSquare,  title: 'Career Readiness Support',       desc: 'Access to interview preparation and career development resources for your final-year and graduating students.' },
              { icon: CheckCircle,    title: 'Flexible Collaboration',         desc: 'Programme formats and schedules are discussed and agreed upon to fit your institution\'s requirements.' },
              { icon: Users,          title: 'Mentor Network',                 desc: 'Students work with mentors who have direct industry experience relevant to their chosen field.' },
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

      {/* Process */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <SectionHeading title="How the Collaboration Process Works" centered />
          <div className="grid sm:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Send an Enquiry',      desc: 'Fill out the partnership enquiry form below with details about your institution.' },
              { step: '02', title: 'Initial Discussion',   desc: 'Our team will reach out to understand your requirements and student profile.' },
              { step: '03', title: 'Customise the Plan',   desc: 'We work together to design a programme or workshop schedule that fits your institution.' },
              { step: '04', title: 'Begin Collaboration',  desc: 'Training sessions are scheduled, students are enrolled, and the programme begins.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="border border-neutral-200 rounded-lg p-5">
                <span className="text-4xl font-bold text-neutral-100 block mb-3">{step}</span>
                <h3 className="text-sm font-semibold text-neutral-800 mb-2">{title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry form */}
      <section className="section-padding bg-neutral-50">
        <div className="section-container">
          <div className="max-w-xl mx-auto">
            <SectionHeading
              title="Partnership Enquiry"
              subtitle="Complete the form below and our team will get back to you within 2 working days."
              centered
            />
            <ContactForm
              fields={extraFields}
              submitLabel="Send Partnership Enquiry"
              successNote="Thank you for your interest in partnering with Grow More. Our team will reach out to you within 2 working days to discuss next steps."
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default CollegePartnerships;
