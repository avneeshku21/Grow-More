import { useState } from "react";
import { Eye, CheckCircle, XCircle } from "lucide-react";
import StatusBadge from "../../components/admin/StatusBadge";
import ConfirmationDialog from "../../components/admin/ConfirmationDialog";
import { certificates as initialCerts } from "../../data/adminData";

export default function Certificates() {
  const [certs,   setCerts]   = useState(initialCerts);
  const [confirm, setConfirm] = useState(null);

  const handleAction = () => {
    if (!confirm) return;
    setCerts((prev) => prev.map((c) =>
      c.id === confirm.cert.id
        ? { ...c, approvalStatus: confirm.action === "approve" ? "Approved" : "Pending", issueDate: confirm.action === "approve" ? "2024-12-22" : null }
        : c
    ));
  };

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-heading font-semibold text-white text-xl">Certificate Management</h2>
        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{certs.length} certificates (demonstration data)</p>
      </div>

      <div
        className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-lg text-xs border"
        style={{ background: "rgba(245,158,11,0.08)", borderColor: "rgba(245,158,11,0.3)", color: "#F59E0B" }}
      >
        ⚠ Demo certificates — not real accreditation
      </div>

      <div className="rounded-[16px] border overflow-hidden" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)", background: "rgba(255,255,255,0.02)" }}>
                {["Cert ID","Student","Programme","Completion","Issue Date","Approval","Actions"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold font-heading" style={{ color: "var(--text-muted)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {certs.map((c) => (
                <tr key={c.id} style={{ borderBottom: "1px solid var(--border)" }} className="last:border-b-0">
                  <td className="px-4 py-3 text-xs font-mono" style={{ color: "var(--accent)" }}>{c.certId}</td>
                  <td className="px-4 py-3 text-xs text-white font-medium">{c.studentName}</td>
                  <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{c.programme}</td>
                  <td className="px-4 py-3"><StatusBadge status={c.completionStatus} /></td>
                  <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{c.issueDate || "—"}</td>
                  <td className="px-4 py-3"><StatusBadge status={c.approvalStatus} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {c.approvalStatus === "Pending" && c.completionStatus === "Completed" && (
                        <button
                          onClick={() => setConfirm({ cert: c, action: "approve" })}
                          className="p-1.5 rounded-lg transition-colors" title="Approve"
                          style={{ color: "var(--text-muted)" }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#22C55E")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                        >
                          <CheckCircle size={14} />
                        </button>
                      )}
                      {c.approvalStatus === "Approved" && (
                        <button
                          onClick={() => setConfirm({ cert: c, action: "revoke" })}
                          className="p-1.5 rounded-lg transition-colors" title="Revoke"
                          style={{ color: "var(--text-muted)" }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#F87171")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                        >
                          <XCircle size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmationDialog
        open={!!confirm} onClose={() => setConfirm(null)} onConfirm={handleAction}
        title={confirm?.action === "approve" ? "Approve Certificate?" : "Revoke Certificate?"}
        description={`${confirm?.action === "approve" ? "Approve" : "Revoke"} certificate ${confirm?.cert?.certId} for ${confirm?.cert?.studentName}? This is a demonstration action.`}
        confirmLabel={confirm?.action === "approve" ? "Approve" : "Revoke"}
        dangerous={confirm?.action === "revoke"}
      />
    </div>
  );
}
