/**
 * Contact.jsx
 * Where: src/pages/public/Contact.jsx
 */

import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import PageHeader    from '../../components/common/PageHeader';
import SectionHeading from '../../components/common/SectionHeading';
import ContactForm    from '../../components/common/ContactForm';

const extraFields = [
  { name: 'phone', label: 'Phone Number', required: false, placeholder: '+91 XXXXX XXXXX', type: 'tel' },
  { name: 'subject', label: 'Subject', required: false, placeholder: 'e.g. Enquiry about Web Development programme' },
];

function Contact() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Have a question or want to know more about our programmes? We'd be happy to hear from you."
        breadcrumb="Contact Us"
      />

      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact form */}
            <div className="lg:col-span-3">
              <SectionHeading
                title="Send Us a Message"
                subtitle="Fill in the form and our team will respond within 1–2 working days."
              />
              <ContactForm fields={extraFields} submitLabel="Send Message" />
            </div>

            {/* Contact info */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div>
                <SectionHeading title="Contact Information" />
                <div className="flex flex-col gap-4">
                  {[
                    { icon: Mail,  label: 'Email',   value: 'contact@growmore.in' },
                    { icon: Phone, label: 'Phone',   value: '+91 XXXXX XXXXX' },
                    { icon: MapPin,label: 'Address', value: 'India' },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center">
                        <Icon size={16} className="text-blue-700" />
                      </span>
                      <div>
                        <p className="text-xs text-neutral-500 mb-0.5">{label}</p>
                        <p className="text-sm text-neutral-800">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-neutral-200 rounded-lg p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Clock size={15} className="text-blue-700" />
                  <h3 className="text-sm font-semibold text-neutral-700">Response Time</h3>
                </div>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  We typically respond to enquiries within 1–2 working days. For urgent matters,
                  please include a contact number in your message.
                </p>
              </div>

              <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-5">
                <p className="text-xs text-neutral-500">
                  <strong className="text-neutral-700">Note:</strong> Contact details shown here
                  are placeholders for demonstration purposes. Real contact information will be
                  updated when the platform goes live.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
