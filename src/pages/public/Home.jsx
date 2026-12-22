/**
 * Home.jsx
 * What: The main landing page of the Grow More website.
 * Why:  First impression for all visitors — showcases what Grow More
 *       offers and directs users to the right sections.
 * Where: src/pages/public/Home.jsx
 */

import { Link } from 'react-router-dom';
import {
  ArrowRight, CheckCircle, BookOpen, Briefcase, Users,
  Award, Lightbulb, MessageSquare, Building2,
} from 'lucide-react';
import SectionHeading from '../../components/common/SectionHeading';
import FAQAccordion   from '../../components/common/FAQAccordion';
import { faqs }       from '../../data/faq';
import { programmes } from '../../data/programmes';
import ProgrammeCard  from '../../components/common/ProgrammeCard';

// --- Hero Section ---
function HeroSection() {
  return (
    <section className="bg-white pt-16 pb-20 border-b border-neutral-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full mb-5">
            Education &amp; Career Development
          </span>
          <h1 className="text-4xl sm:text-5xl font-semibold text-neutral-800 leading-tight tracking-tight mb-5">
            Build the skills that<br className="hidden sm:block" /> employers look for.
          </h1>
          <p className="text-neutral-500 text-lg leading-relaxed mb-8 max-w-xl">
            Grow More provides structured internship programmes, hands-on training, and
            career development support to help students and fresh graduates step confidently
            into the professional world.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/programmes" className="btn-primary">
              Explore Programmes <ArrowRight size={15} className="ml-1" />
            </Link>
            <Link to="/about" className="btn-secondary">
              Learn About Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Introduction ---
function IntroSection() {
  const highlights = [
    { icon: BookOpen,  text: 'Practical, project-based learning' },
    { icon: Briefcase, text: 'Industry-relevant skill development' },
    { icon: Users,     text: 'Mentor-guided training sessions' },
    { icon: Award,     text: 'Verifiable completion certificate' },
  ];

  return (
    <section className="section-padding bg-neutral-50">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading
              title="What is Grow More?"
              subtitle="Grow More is an education and career development platform that bridges the gap between college education and industry expectations. We work directly with students to build relevant skills through structured programmes and real project experience."
            />
            <ul className="flex flex-col gap-3">
              {highlights.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-sm text-neutral-700">
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center">
                    <Icon size={14} className="text-blue-700" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white border border-neutral-200 rounded-lg p-8">
            <p className="text-neutral-600 text-sm leading-relaxed mb-5">
              Many students complete their degrees without hands-on exposure to real tools,
              workflows, or workplace expectations. Grow More addresses this through
              carefully designed programmes that focus on applied learning rather than
              just theory.
            </p>
            <p className="text-neutral-600 text-sm leading-relaxed">
              Our programmes are designed around current industry requirements, ensuring
              that the skills you develop are directly applicable to the roles you are
              preparing for.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Programmes Preview ---
function ProgrammesSection() {
  const featured = programmes.slice(0, 3);
  return (
    <section className="section-padding bg-white">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <SectionHeading
            title="Internship Programmes"
            subtitle="Hands-on programmes across multiple domains to help you gain practical experience."
          />
          <Link to="/programmes" className="btn-secondary shrink-0">
            View All Programmes
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((prog) => (
            <ProgrammeCard key={prog.id} programme={prog} />
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Summer Training ---
function SummerTrainingSection() {
  return (
    <section className="section-padding bg-blue-700">
      <div className="section-container">
        <div className="max-w-2xl">
          <span className="inline-block px-3 py-1 bg-blue-600 text-blue-100 text-xs font-medium rounded-full mb-4">
            Summer Training
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-4 tracking-tight">
            Make your summer count.
          </h2>
          <p className="text-blue-100 text-base leading-relaxed mb-7">
            Our structured summer training programmes are designed for students who want
            to use their semester break to gain real skills and work on industry-relevant
            projects. Training includes daily sessions, guided project work, and a final
            assessment.
          </p>
          <Link to="/summer-training" className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-blue-700 text-sm font-medium rounded-md hover:bg-blue-50 transition-colors">
            Explore Summer Training <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

// --- Why Choose Grow More ---
function WhySection() {
  const reasons = [
    {
      icon: Lightbulb,
      title: 'Practical Focus',
      desc: 'Every programme is built around real-world tasks and projects, not just theoretical content.',
    },
    {
      icon: Users,
      title: 'Mentor-Guided Learning',
      desc: 'Students work alongside experienced mentors who provide feedback and direction.',
    },
    {
      icon: BookOpen,
      title: 'Structured Curriculum',
      desc: 'Week-by-week plans ensure steady progress with clearly defined learning outcomes.',
    },
    {
      icon: Award,
      title: 'Verifiable Certificates',
      desc: 'Completion certificates are issued with a unique ID that can be verified online.',
    },
    {
      icon: Briefcase,
      title: 'Career Readiness',
      desc: 'We include resume guidance, mock interviews, and interview preparation in our support.',
    },
    {
      icon: Building2,
      title: 'College Collaborations',
      desc: 'We partner with institutions to extend training opportunities to their students.',
    },
  ];

  return (
    <section className="section-padding bg-neutral-50">
      <div className="section-container">
        <SectionHeading
          title="Why Choose Grow More?"
          subtitle="What sets our approach apart from generic online courses."
          centered
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map(({ icon: Icon, title, desc }) => (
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
  );
}

// --- Learning Process ---
function ProcessSection() {
  const steps = [
    { step: '01', title: 'Apply', desc: 'Register and choose a programme that matches your interests and goals.' },
    { step: '02', title: 'Learn', desc: 'Attend structured sessions, complete exercises, and work with your mentor.' },
    { step: '03', title: 'Build', desc: 'Work on a real project that demonstrates what you have learned.' },
    { step: '04', title: 'Complete', desc: 'Submit your project, receive feedback, and earn your certificate.' },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="section-container">
        <SectionHeading
          title="How the Learning Process Works"
          subtitle="A simple four-step journey from application to certification."
          centered
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ step, title, desc }) => (
            <div key={step} className="relative">
              <span className="text-5xl font-bold text-neutral-100 mb-3 block">{step}</span>
              <h3 className="text-sm font-semibold text-neutral-800 mb-2">{title}</h3>
              <p className="text-sm text-neutral-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Workshops Teaser ---
function WorkshopsSection() {
  const topics = [
    'Resume Writing and LinkedIn Profile',
    'Introduction to Git and GitHub',
    'Communication Skills for Interviews',
    'Introduction to Cloud Computing',
    'Python for Beginners',
    'Understanding Agile and Scrum',
  ];

  return (
    <section className="section-padding bg-neutral-50">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <SectionHeading
            title="Workshops and Short Events"
            subtitle="Short, focused sessions on topics relevant to students entering the workforce."
          />
          <Link to="/workshops" className="btn-secondary shrink-0">View Workshops</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {topics.map((topic) => (
            <div key={topic} className="flex items-center gap-3 p-4 bg-white border border-neutral-200 rounded-lg">
              <CheckCircle size={16} className="text-blue-600 shrink-0" />
              <span className="text-sm text-neutral-700">{topic}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- College Partnership ---
function PartnershipSection() {
  return (
    <section className="section-padding bg-white">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading
              title="Partner with Grow More"
              subtitle="We collaborate with colleges and universities to provide structured training programmes, workshops, and internship opportunities for their students."
            />
            <ul className="flex flex-col gap-3 mb-7">
              {[
                'Customised training programmes for your students',
                'Campus workshops on emerging technologies',
                'Internship opportunities for enrolled students',
                'Support for placement readiness activities',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-neutral-700">
                  <CheckCircle size={16} className="text-blue-600 mt-0.5 shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
            <Link to="/college-partnerships" className="btn-primary">
              Learn About Partnerships
            </Link>
          </div>
          <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-8">
            <MessageSquare size={28} className="text-blue-600 mb-4" />
            <h3 className="text-base font-semibold text-neutral-800 mb-3">
              Interested in partnering?
            </h3>
            <p className="text-sm text-neutral-500 leading-relaxed mb-5">
              Send us an enquiry through the College Partnerships page and our team will
              reach out to discuss how we can support your institution's students.
            </p>
            <Link to="/college-partnerships" className="btn-secondary text-sm">
              Send an Enquiry
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- FAQ Teaser ---
function FAQSection() {
  return (
    <section className="section-padding bg-neutral-50">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle="Answers to common questions about Grow More programmes and services."
          />
          <Link to="/faq" className="btn-secondary shrink-0">View All FAQs</Link>
        </div>
        <FAQAccordion items={faqs.slice(0, 5)} />
      </div>
    </section>
  );
}

// --- CTA / Contact ---
function CTASection() {
  return (
    <section className="section-padding bg-white">
      <div className="section-container text-center">
        <h2 className="text-2xl sm:text-3xl font-semibold text-neutral-800 mb-4 tracking-tight">
          Ready to get started?
        </h2>
        <p className="text-neutral-500 text-base max-w-lg mx-auto mb-7">
          Register today to explore our programmes, or get in touch if you have any
          questions.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link to="/register" className="btn-primary">Register Now</Link>
          <Link to="/contact"  className="btn-secondary">Contact Us</Link>
        </div>
      </div>
    </section>
  );
}

// --- Main Home Component ---
function Home() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <ProgrammesSection />
      <SummerTrainingSection />
      <WhySection />
      <ProcessSection />
      <WorkshopsSection />
      <PartnershipSection />
      <FAQSection />
      <CTASection />
    </>
  );
}

export default Home;
