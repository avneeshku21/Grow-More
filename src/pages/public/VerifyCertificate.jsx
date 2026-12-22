/**
 * VerifyCertificate.jsx
 * Where: src/pages/public/VerifyCertificate.jsx
 */

import { useState } from 'react';
import { Search, CheckCircle, XCircle, Info } from 'lucide-react';
import PageHeader from '../../components/common/PageHeader';

// Sample demo certificate IDs for demonstration
const DEMO_CERTIFICATES = {
  'GM-2024-WD-001': {
    name: 'Rahul Sharma',
    programme: 'Full Stack Web Development',
    duration: '3 Months',
    issueDate: 'November 2024',
  },
  'GM-2024-DS-002': {
    name: 'Priya Verma',
    programme: 'Data Science and Analytics',
    duration: '3 Months',
    issueDate: 'October 2024',
  },
  'GM-2024-DM-003': {
    name: 'Arjun Nair',
    programme: 'Digital Marketing',
    duration: '2 Months',
    issueDate: 'September 2024',
  },
};

function VerifyCertificate() {
  const [certId,  setCertId]  = useState('');
  const [result,  setResult]  = useState(null); // 'found' | 'not-found' | null
  const [certData, setCertData] = useState(null);

  const handleVerify = (e) => {
    e.preventDefault();
    const trimmed = certId.trim().toUpperCase();
    if (!trimmed) return;

    const found = DEMO_CERTIFICATES[trimmed];
    if (found) {
      setResult('found');
      setCertData(found);
    } else {
      setResult('not-found');
      setCertData(null);
    }
  };

  return (
    <>
      <PageHeader
        title="Verify Certificate"
        subtitle="Enter a Grow More certificate ID to verify its authenticity."
        breadcrumb="Verify Certificate"
      />

      <section className="section-padding bg-white">
        <div className="max-w-xl mx-auto px-4 sm:px-6">
          {/* Demo notice */}
          <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg mb-8">
            <Info size={16} className="text-blue-700 mt-0.5 shrink-0" />
            <p className="text-sm text-blue-700">
              <strong>Demonstration mode:</strong> This page is for UI demonstration only.
              Real certificate verification will be connected to the backend in a future phase.
              To test the demo, try: <code className="font-mono bg-blue-100 px-1 rounded">GM-2024-WD-001</code>
            </p>
          </div>

          {/* Search form */}
          <form onSubmit={handleVerify} className="flex flex-col gap-4 mb-8">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2" htmlFor="cert-id">
                Certificate ID
              </label>
              <input
                id="cert-id"
                type="text"
                value={certId}
                onChange={(e) => { setCertId(e.target.value); setResult(null); }}
                placeholder="e.g. GM-2024-WD-001"
                className="input-field uppercase"
              />
            </div>
            <button type="submit" className="btn-primary">
              <Search size={15} className="mr-1.5" /> Verify Certificate
            </button>
          </form>

          {/* Result: Found */}
          {result === 'found' && certData && (
            <div className="border border-green-200 bg-green-50 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-5">
                <CheckCircle size={20} className="text-green-600" />
                <h3 className="text-base font-semibold text-green-800">Certificate Verified</h3>
              </div>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
                <div>
                  <dt className="text-neutral-500 mb-0.5">Certificate ID</dt>
                  <dd className="font-medium text-neutral-800 font-mono">{certId.toUpperCase()}</dd>
                </div>
                <div>
                  <dt className="text-neutral-500 mb-0.5">Issued To</dt>
                  <dd className="font-medium text-neutral-800">{certData.name}</dd>
                </div>
                <div>
                  <dt className="text-neutral-500 mb-0.5">Programme</dt>
                  <dd className="font-medium text-neutral-800">{certData.programme}</dd>
                </div>
                <div>
                  <dt className="text-neutral-500 mb-0.5">Duration</dt>
                  <dd className="font-medium text-neutral-800">{certData.duration}</dd>
                </div>
                <div>
                  <dt className="text-neutral-500 mb-0.5">Issue Date</dt>
                  <dd className="font-medium text-neutral-800">{certData.issueDate}</dd>
                </div>
                <div>
                  <dt className="text-neutral-500 mb-0.5">Issued By</dt>
                  <dd className="font-medium text-neutral-800">Grow More</dd>
                </div>
              </dl>
              <p className="text-xs text-neutral-400 mt-5">
                * This is a demonstration result. Live verification will connect to the backend.
              </p>
            </div>
          )}

          {/* Result: Not Found */}
          {result === 'not-found' && (
            <div className="border border-red-200 bg-red-50 rounded-lg p-6 flex items-start gap-3">
              <XCircle size={20} className="text-red-500 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-red-800 mb-1">Certificate Not Found</h3>
                <p className="text-sm text-red-700">
                  No certificate was found for ID <strong>{certId.toUpperCase()}</strong>.
                  Please check the ID and try again.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default VerifyCertificate;
