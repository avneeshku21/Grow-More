/**
 * Students.jsx — Student management with search, filter, table, actions.
 */
import { useState } from "react";
import { Search, Filter, Eye, UserX, UserCheck, ChevronDown } from "lucide-react";
import StatusBadge      from "../../components/admin/StatusBadge";
import ConfirmationDialog from "../../components/admin/ConfirmationDialog";
import Modal            from "../../components/admin/Modal";
import Pagination       from "../../components/admin/Pagination";
import EmptyState       from "../../components/admin/EmptyState";
import { students }     from "../../data/studentData";

const PAGE_SIZE = 8;

export default function Students() {
  const [search,    setSearch]    = useState("");
  const [progFilter,setProgFilter]= useState("All");
  const [statusFilter,setStatusFilter] = useState("All");
  const [page,      setPage]      = useState(1);
  const [viewStudent,setViewStudent]  = useState(null);
  const [confirmAction,setConfirmAction] = useState(null); // { type, student }
  const [localStudents, setLocalStudents] = useState(students);

  const programmes = ["All", ...new Set(localStudents.map((s) => s.programme))];
  const statuses   = ["All", "Active", "Completed", "Suspended"];

  const filtered = localStudents.filter((s) => {
    const q = search.toLowerCase();
    const matchQ = s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q) || s.id.toLowerCase().includes(q);
    const matchP = progFilter  === "All" || s.programme === progFilter;
    const matchS = statusFilter === "All" || s.status   === statusFilter;
    return matchQ && matchP && matchS;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged      = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleAction = () => {
    if (!confirmAction) return;
    const { type, student } = confirmAction;
    setLocalStudents((prev) =>
      prev.map((s) =>
        s.id === student.id
          ? { ...s, status: type === "suspend" ? "Suspended" : "Active" }
          : s
      )
    );
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-heading font-semibold text-white text-xl">Students</h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{localStudents.length} total students (demonstration data)</p>
        </div>
      </div>

      {/* Filters */}
      <div
        className="flex flex-col sm:flex-row gap-3 p-4 rounded-[14px] border"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        {/* Search */}
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-muted)" }} />
          <input
            type="text" value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search by name, email or ID..."
            className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border"
            style={{ background: "rgba(255,255,255,0.04)", borderColor: "var(--border)", color: "var(--text)" }}
          />
        </div>
        {/* Programme filter */}
        <div className="relative">
          <select
            value={progFilter}
            onChange={(e) => { setProgFilter(e.target.value); setPage(1); }}
            className="appearance-none pl-3 pr-8 py-2 text-sm rounded-lg border cursor-pointer"
            style={{ background: "rgba(255,255,255,0.04)", borderColor: "var(--border)", color: "var(--text-muted)" }}
          >
            {programmes.map((p) => <option key={p} value={p} style={{ background: "#1A1A2E" }}>{p === "All" ? "All Programmes" : p}</option>)}
          </select>
          <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-muted)" }} />
        </div>
        {/* Status filter */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            className="appearance-none pl-3 pr-8 py-2 text-sm rounded-lg border cursor-pointer"
            style={{ background: "rgba(255,255,255,0.04)", borderColor: "var(--border)", color: "var(--text-muted)" }}
          >
            {statuses.map((s) => <option key={s} value={s} style={{ background: "#1A1A2E" }}>{s === "All" ? "All Statuses" : s}</option>)}
          </select>
          <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-muted)" }} />
        </div>
      </div>

      {/* Table */}
      <div
        className="rounded-[16px] border overflow-hidden"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        {paged.length === 0 ? (
          <EmptyState title="No students found" description="Try adjusting your search or filters." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)", background: "rgba(255,255,255,0.02)" }}>
                  {["ID","Name","Programme","Enrolled","Progress","Status","Actions"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold font-heading" style={{ color: "var(--text-muted)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paged.map((student) => (
                  <tr key={student.id} style={{ borderBottom: "1px solid var(--border)" }} className="last:border-b-0">
                    <td className="px-4 py-3 text-xs font-mono" style={{ color: "var(--text-muted)" }}>{student.id}</td>
                    <td className="px-4 py-3">
                      <div>
                        <p className="text-white text-xs font-medium">{student.name}</p>
                        <p className="text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>{student.email}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{student.programme}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{student.enrollDate}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.08)", minWidth: 60 }}>
                          <div className="h-full rounded-full" style={{ width: `${student.progress}%`, background: student.progress >= 80 ? "#22C55E" : student.progress >= 50 ? "#7B6CF6" : "#F59E0B" }} />
                        </div>
                        <span className="text-xs" style={{ color: "var(--text-muted)" }}>{student.progress}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3"><StatusBadge status={student.status} /></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setViewStudent(student)}
                          className="p-1.5 rounded-lg transition-colors" title="View"
                          style={{ color: "var(--text-muted)" }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                        >
                          <Eye size={14} />
                        </button>
                        {student.status === "Active" && (
                          <button
                            onClick={() => setConfirmAction({ type: "suspend", student })}
                            className="p-1.5 rounded-lg transition-colors" title="Suspend"
                            style={{ color: "var(--text-muted)" }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = "#F87171")}
                            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                          >
                            <UserX size={14} />
                          </button>
                        )}
                        {student.status === "Suspended" && (
                          <button
                            onClick={() => setConfirmAction({ type: "activate", student })}
                            className="p-1.5 rounded-lg transition-colors" title="Activate"
                            style={{ color: "var(--text-muted)" }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = "#22C55E")}
                            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                          >
                            <UserCheck size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />

      {/* View Student Modal */}
      <Modal open={!!viewStudent} onClose={() => setViewStudent(null)} title="Student Profile" size="md">
        {viewStudent && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold font-heading" style={{ background: "var(--primary)" }}>
                {viewStudent.name.charAt(0)}
              </div>
              <div>
                <p className="font-heading font-semibold text-white text-base">{viewStudent.name}</p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>{viewStudent.id}</p>
              </div>
              <div className="ml-auto"><StatusBadge status={viewStudent.status} /></div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {[["Email", viewStudent.email],["Phone", viewStudent.phone],["College", viewStudent.college],["Course", viewStudent.course],["Programme", viewStudent.programme],["Batch", viewStudent.batch || "—"],["Enrolled", viewStudent.enrollDate],["Progress", `${viewStudent.progress}%`]].map(([label, val]) => (
                <div key={label} className="p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}>
                  <p className="mb-0.5" style={{ color: "var(--text-muted)" }}>{label}</p>
                  <p className="font-medium text-white">{val}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-center" style={{ color: "rgba(160,160,172,0.4)" }}>Demonstration data — not a real student record</p>
          </div>
        )}
      </Modal>

      {/* Confirm suspend / activate */}
      <ConfirmationDialog
        open={!!confirmAction}
        onClose={() => setConfirmAction(null)}
        onConfirm={handleAction}
        title={confirmAction?.type === "suspend" ? "Suspend Student?" : "Activate Student?"}
        description={
          confirmAction?.type === "suspend"
            ? `Suspend ${confirmAction?.student?.name}? They will lose access to their enrolled programmes. This is a demonstration action.`
            : `Reactivate ${confirmAction?.student?.name}? This is a demonstration action.`
        }
        confirmLabel={confirmAction?.type === "suspend" ? "Suspend" : "Activate"}
        dangerous={confirmAction?.type === "suspend"}
      />
    </div>
  );
}
