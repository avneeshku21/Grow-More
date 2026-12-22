import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import StatusBadge from "../../components/admin/StatusBadge";
import Pagination from "../../components/admin/Pagination";
import { payments as initialPayments } from "../../data/adminData";

const PAGE_SIZE = 8;
const STATUSES = ["All","Successful","Pending","Failed","Refunded"];

export default function Payments() {
  const [search,  setSearch]  = useState("");
  const [statusF, setStatusF] = useState("All");
  const [page,    setPage]    = useState(1);

  const filtered = initialPayments.filter((p) => {
    const q = search.toLowerCase();
    return (
      (p.studentName.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)) &&
      (statusF === "All" || p.status === statusF)
    );
  });
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged      = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  const total = initialPayments.filter((p) => p.status === "Successful").reduce((acc, p) => acc + parseInt(p.amount.replace(/[^\d]/g, "")), 0);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h2 className="font-heading font-semibold text-white text-xl">Payments &amp; Transactions</h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{initialPayments.length} transactions (demonstration data)</p>
        </div>
        <div className="rounded-[12px] border px-4 py-3 text-right" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>Total Collected (Demo)</p>
          <p className="font-heading font-bold text-white text-lg">₹{total.toLocaleString("en-IN")}</p>
        </div>
      </div>

      <div
        className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-lg text-xs border"
        style={{ background: "rgba(248,113,113,0.08)", borderColor: "rgba(248,113,113,0.3)", color: "#F87171" }}
      >
        ⚠ Payment records are demonstration data only — no real transactions
      </div>

      <div className="flex flex-col sm:flex-row gap-3 p-4 rounded-[14px] border" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-muted)" }} />
          <input type="text" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search by student or transaction ID..." className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border" style={{ background: "rgba(255,255,255,0.04)", borderColor: "var(--border)", color: "var(--text)" }} />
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
                {["Txn ID","Student","Programme","Amount","Date","Status"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold font-heading" style={{ color: "var(--text-muted)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paged.map((p) => (
                <tr key={p.id} style={{ borderBottom: "1px solid var(--border)" }} className="last:border-b-0">
                  <td className="px-4 py-3 text-xs font-mono" style={{ color: "var(--text-muted)" }}>{p.id}</td>
                  <td className="px-4 py-3 text-xs text-white font-medium">{p.studentName}</td>
                  <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{p.programme}</td>
                  <td className="px-4 py-3 text-xs text-white font-semibold">{p.amount}</td>
                  <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{p.date}</td>
                  <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
