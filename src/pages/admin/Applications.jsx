import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import StatusBadge from "../../components/admin/StatusBadge";
import ConfirmationDialog from "../../components/admin/ConfirmationDialog";
import Pagination from "../../components/admin/Pagination";
import { applications as initialApps } from "../../data/adminData";

const PAGE_SIZE = 8;
const STATUSES = ["All","Pending","Under Review","Approved","Rejected"];

export default function Applications() {
  const [apps,     setApps]     = useState(initialApps);
  const [search,   setSearch]   = useState("");
  const [statusF,  setStatusF]  = useState("All");
  const [page,     setPage]     = useState(1);
  const [confirm,  setConfirm]  = useState(null); // { app, newStatus }

  const filtered = apps.filter((a) => {
    const q = search.toLowerCase();
    return (
      (a.studentName.toLowerCase().includes(q) || a.programme.toLowerCase().includes(q) || a.id.toLowerCase().includes(q)) &&
      (statusF === "All" || a.status === statusF)
    );
  });
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  const applyStatus = () => {
    if (!confirm) return;
    setApps((prev) => prev.map((a) => a.id === confirm.app.id ? { ...a, status: confirm.newStatus } : a));
  };

  const ACTION_BTNS = [
    { label:"Approve",      status:"Approved",     color:"#22C55E" },
    { label:"Under Review", status:"Under Review",  color:"#06B6D4" },
    { label:"Reject",       status:"Rejected",      color:"#F87171" },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-heading font-semibold text-white text-xl">Applications</h2>
        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{apps.length} total applications (demonstration data)</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 p-4 rounded-[14px] border" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-muted)" }} />
          <input type="text" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search by student, programme or ID..." className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border" style={{ background: "rgba(255,255,255,0.04)", borderColor: "var(--border)", color: "var(--text)" }} />
        </div>
        <div className="relative">
          <select value={statusF} onChange={(e) => { setStatusF(e.target.value); setPage(1); }} className="appearance-none pl-3 pr-8 py-2 text-sm rounded-lg border cursor-pointer" style={{ background: "rgba(255,255,255,0.04)", borderColor: "var(--border)", color: "var(--text-muted)" }}>
            {STATUSES.map((s) => <option key={s} value={s} style={{ background: "#1A1A2E" }}>{s === "All" ? "All Statuses" : s}</option>)}
          </select>
          <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-muted)" }} />
        </div>
      </div>

      <div className="rounded-[16px] border overflow-hidden" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)", background: "rgba(255,255,255,0.02)" }}>
                {["App ID","Student","Programme","Date","Status","Actions"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold font-heading" style={{ color: "var(--text-muted)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((app) => (
                <tr key={app.id} style={{ borderBottom: "1px solid var(--border)" }} className="last:border-b-0">
                  <td className="px-4 py-3 text-xs font-mono" style={{ color: "var(--text-muted)" }}>{app.id}</td>
                  <td className="px-4 py-3">
                    <p className="text-white text-xs font-medium">{app.studentName}</p>
                    <p className="text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>{app.email}</p>
                  </td>
                  <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{app.programme}</td>
                  <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{app.date}</td>
                  <td className="px-4 py-3"><StatusBadge status={app.status} /></td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {ACTION_BTNS.filter((b) => b.status !== app.status).map((btn) => (
                        <button key={btn.status} onClick={() => setConfirm({ app, newStatus: btn.status })}
                          className="px-2.5 py-1 text-[10px] font-medium rounded-lg border transition-colors"
                          style={{ borderColor: btn.color + "44", color: btn.color, background: btn.color + "11" }}>
                          {btn.label}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />

      <ConfirmationDialog
        open={!!confirm} onClose={() => setConfirm(null)} onConfirm={applyStatus}
        title={`Mark as "${confirm?.newStatus}"?`}
        description={`Change application ${confirm?.app?.id} status to "${confirm?.newStatus}". This is a demonstration action.`}
        confirmLabel="Confirm"
        dangerous={confirm?.newStatus === "Rejected"}
      />
    </div>
  );
}
