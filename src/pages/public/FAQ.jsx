import { Link } from "react-router-dom";
import PageHeader    from "../../components/common/PageHeader";
import SectionHeading from "../../components/common/SectionHeading";
import FAQAccordion   from "../../components/common/FAQAccordion";
import { faqs }       from "../../data/faq";

export default function FAQ() {
  const half = Math.ceil(faqs.length / 2);
  return (
    <>
      <PageHeader title="Frequently Asked Questions" subtitle="Answers to common questions about Grow More, our programmes, and how we work." breadcrumb="FAQ" />

      <section className="section-padding" style={{ background: "var(--bg)" }}>
        <div className="section-container">
          <SectionHeading title="Common Questions" subtitle="If you cannot find an answer below, feel free to reach out through the Contact page." centered />

          {/* Two-column accordion */}
          <div className="grid lg:grid-cols-2 gap-5">
            <FAQAccordion items={faqs.slice(0, half)} />
            <FAQAccordion items={faqs.slice(half)} />
          </div>

          <div className="mt-10 text-center">
            <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>Still have a question? Our team is here to help.</p>
            <Link to="/contact" className="btn-primary">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
