import { useState } from "react";
import { Search, CheckCircle, XCircle, Info } from "lucide-react";
import PageHeader from "../../components/common/PageHeader";

const DEMO_CERTS = {
  "GM-2024-WD-001": { name: "Rahul Sharma",  programme: "Full Stack Web Development",  duration: "3 Months", issueDate: "November 2024" },
  "GM-2024-DS-002": { name: "Priya Verma",   programme: "Data Science and Analytics",  duration: "3 Months", issueDate: "October 2024" },
  "GM-2024-DM-003": { name: "Arjun Nair",    programme: "Digital Marketing",           duration: "2 Months", issueDate: "September 2024" },
};

export default function VerifyCertificate() {
  const [certId,   setCertId]   = useState("");
  const [result,   setResult]   = useState(null);
  const [certData, setCertData] = useState(null);

  const handleVerify = (e) => {
    e.preventDefault();
    const t = certId.trim().toUpperCase();
    if (!t) return;
    const found = DEMO_CERTS[t];
    if (found) { setResult("found"); setCertData(found); }
    else       { setResult("not-found"); setCertData(null); }
  };

  return (
    <>
      <PageHeader title="Verify Certificate" subtitle="Enter a Grow More certificate ID to verify its authenticity." breadcrumb="Verify Certificate" />

      <section className="section-padding" style={{ background: "var(--bg)" }}>
        <div className="max-w-xl mx-auto px-4 sm:px-6">
          {/* Demo notice */}
          <div className="flex items-start gap-3 p-4 rounded-[14px] border mb-8" style={{ background: "rgba(85,65,248,0.08)", borderColor: "rgba(123,108,246,0.3)" }}>
            <Info size={15} style={{ color: "var(--accent)", marginTop: 1, flexShrink: 0 }} />
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              <strong className="text-white">Demonstration mode:</strong> Real certificate verification will connect to the backend in a future phase. Try{" "}
              <code className="font-mono px-1 py-0.5 rounded text-xs" style={{ background: "rgba(123,108,246,0.15)", color: "var(--accent)" }}>GM-2024-WD-001</code>
            </p>
          </div>

          {/* Search form */}
          <form onSubmit={handleVerify} className="flex flex-col gap-4 mb-8">
            <div>
              <label className="block text-sm font-medium text-white mb-2" htmlFor="cert-id">Certificate ID</label>
              <input id="cert-id" type="text" value={certId} onChange={(e) => { setCertId(e.target.value); setResult(null); }} placeholder="e.g. GM-2024-WD-001" className="input-field uppercase" />
            </div>
            <button type="submit" className="btn-primary w-full">
              <Search size={15} /> Verify Certificate
            </button>
          </form>

          {/* Found */}
          {result === "found" && certData && (
            <div className="card" style={{ borderColor: "rgba(34,197,94,0.3)", background: "rgba(34,197,94,0.05)" }}>
              <div className="flex items-center gap-2 mb-5">
                <CheckCircle size={18} style={{ color: "#22C55E" }} />
                <h3 className="font-heading font-semibold text-white text-base">Certificate Verified</h3>
              </div>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
                {[["Certificate ID", certId.toUpperCase()],["Issued To", certData.name],["Programme", certData.programme],["Duration", certData.duration],["Issue Date", certData.issueDate],["Issued By","Grow More"]].map(([dt, dd]) => (
                  <div key={dt}>
                    <dt className="text-xs mb-0.5" style={{ color: "var(--text-muted)" }}>{dt}</dt>
                    <dd className="font-medium text-white text-sm font-mono">{dd}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-xs mt-5" style={{ color: "rgba(160,160,172,0.5)" }}>* Demonstration result — live verification will connect to the backend.</p>
            </div>
          )}

          {/* Not found */}
          {result === "not-found" && (
            <div className="card flex items-start gap-3" style={{ borderColor: "rgba(248,113,113,0.3)", background: "rgba(248,113,113,0.05)" }}>
              <XCircle size={18} style={{ color: "#F87171", flexShrink: 0, marginTop: 2 }} />
              <div>
                <h3 className="font-heading font-semibold text-white text-sm mb-1">Certificate Not Found</h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  No certificate was found for ID <strong className="text-white font-mono">{certId.toUpperCase()}</strong>. Please check the ID and try again.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
