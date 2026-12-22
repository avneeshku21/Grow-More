import { useState } from "react";
import { Plus, Eye } from "lucide-react";
import StatusBadge from "../../components/admin/StatusBadge";
import Modal from "../../components/admin/Modal";
import EmptyState from "../../components/admin/EmptyState";
import { assignments as initialAssignments } from "../../data/adminData";

const BLANK = { title:"", programme:"", batch:"", deadline:"", totalMarks:"", description:"" };

export default function Assignments() {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [editModal,   setEditModal]   = useState(null);
  const [viewModal,   setViewModal]   = useState(null);
  const [form,        setForm]        = useState(BLANK);

  const handleSave = () => {
    if (!form.title.trim()) return;
    if (editModal?.id) {
      setAssignments((p) => p.map((a) => a.id === editModal.id ? { ...a, ...form } : a));
    } else {
      setAssignments((p) => [...p, { ...BLANK, ...form, id: "ASN" + Date.now(), submissions: 0, status: "Active" }]);
    }
    setEditModal(null);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-heading font-semibold text-white text-xl">Assignments &amp; Projects</h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{assignments.length} assignments (demonstration data)</p>
        </div>
        <button onClick={() => { setForm(BLANK); setEditModal({}); }} className="btn-primary text-sm self-start sm:self-auto">
          <Plus size={15} /> Create Assignment
        </button>
      </div>

      <div className="rounded-[16px] border overflow-hidden" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        {assignments.length === 0 ? <EmptyState title="No assignments yet" /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)", background: "rgba(255,255,255,0.02)" }}>
                  {["Assignment","Programme","Batch","Deadline","Marks","Submissions","Status",""].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold font-heading" style={{ color: "var(--text-muted)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {assignments.map((a) => (
                  <tr key={a.id} style={{ borderBottom: "1px solid var(--border)" }} className="last:border-b-0">
                    <td className="px-4 py-3"><p className="text-white text-xs font-medium">{a.title}</p><p className="text-[10px]" style={{ color: "var(--text-muted)" }}>{a.id}</p></td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{a.programme}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{a.batch}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{a.deadline}</td>
                    <td className="px-4 py-3 text-xs text-white">{a.totalMarks}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{a.submissions}</td>
                    <td className="px-4 py-3"><StatusBadge status={a.status} /></td>
                    <td className="px-4 py-3">
                      <button onClick={() => setViewModal(a)} className="p-1.5 rounded-lg transition-colors" style={{ color: "var(--text-muted)" }} onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}><Eye size={13} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create/Edit modal */}
      <Modal open={editModal !== null} onClose={() => setEditModal(null)} title="Create Assignment" size="md">
        <div className="flex flex-col gap-4">
          {[["title","Title"],["programme","Programme"],["batch","Batch"],["deadline","Deadline","date"],["totalMarks","Total Marks","number"]].map(([name,label,type]) => (
            <div key={name}>
              <label className="block text-xs font-medium text-white mb-1.5">{label}</label>
              <input type={type||"text"} value={form[name]||""} onChange={(e) => setForm((p) => ({ ...p, [name]: e.target.value }))} className="input-field text-xs" />
            </div>
          ))}
          <div>
            <label className="block text-xs font-medium text-white mb-1.5">Description / Instructions</label>
            <textarea rows={3} value={form.description||""} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} className="input-field text-xs resize-none" />
          </div>
        </div>
        <div className="flex gap-3 justify-end mt-6">
          <button onClick={() => setEditModal(null)} className="btn-secondary text-sm px-4 py-2">Cancel</button>
          <button onClick={handleSave} className="btn-primary text-sm px-4 py-2">Save</button>
        </div>
      </Modal>

      {/* View modal */}
      <Modal open={!!viewModal} onClose={() => setViewModal(null)} title="Assignment Details" size="md">
        {viewModal && (
          <div className="flex flex-col gap-3 text-xs">
            {[["ID",viewModal.id],["Title",viewModal.title],["Programme",viewModal.programme],["Batch",viewModal.batch],["Deadline",viewModal.deadline],["Total Marks",viewModal.totalMarks],["Submissions",viewModal.submissions]].map(([label,val]) => (
              <div key={label} className="flex items-start justify-between gap-4 py-2 border-b last:border-b-0" style={{ borderColor: "var(--border)" }}>
                <span style={{ color: "var(--text-muted)" }}>{label}</span>
                <span className="text-white font-medium text-right">{val}</span>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}
