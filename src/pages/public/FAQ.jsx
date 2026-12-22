/**
 * FAQ.jsx
 * Where: src/pages/public/FAQ.jsx
 */

import { Link } from 'react-router-dom';
import PageHeader    from '../../components/common/PageHeader';
import SectionHeading from '../../components/common/SectionHeading';
import FAQAccordion   from '../../components/common/FAQAccordion';
import { faqs }       from '../../data/faq';

function FAQ() {
  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        subtitle="Answers to common questions about Grow More, our programmes, and how we work."
        breadcrumb="FAQ"
      />

      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="max-w-3xl mx-auto">
            <SectionHeading
              title="Common Questions"
              subtitle="If you can't find an answer below, feel free to reach out through the Contact page."
              centered
            />
            <FAQAccordion items={faqs} />

            {/* CTA */}
            <div className="mt-10 text-center">
              <p className="text-sm text-neutral-500 mb-4">
                Still have a question? Our team is here to help.
              </p>
              <Link to="/contact" className="btn-primary">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default FAQ;
