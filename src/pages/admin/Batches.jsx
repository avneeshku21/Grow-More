import { useState } from "react";
import { Plus, Edit2 } from "lucide-react";
import StatusBadge from "../../components/admin/StatusBadge";
import Modal from "../../components/admin/Modal";
import EmptyState from "../../components/admin/EmptyState";
import { batches as initialBatches } from "../../data/adminData";

const BLANK = { name:"", programme:"", mentor:"", startDate:"", endDate:"", status:"Upcoming" };

export default function Batches() {
  const [batches, setBatches] = useState(initialBatches);
  const [editBatch, setEditBatch] = useState(null);
  const [form, setForm] = useState(BLANK);

  const handleSave = () => {
    if (!form.name.trim()) return;
    if (editBatch?.id) {
      setBatches((p) => p.map((b) => b.id === editBatch.id ? { ...b, ...form } : b));
    } else {
      setBatches((p) => [...p, { ...BLANK, ...form, id: "BAT" + Date.now(), students: 0 }]);
    }
    setEditBatch(null);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-heading font-semibold text-white text-xl">Training &amp; Batches</h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{batches.length} batches (demonstration data)</p>
        </div>
        <button onClick={() => { setForm(BLANK); setEditBatch({}); }} className="btn-primary text-sm self-start sm:self-auto">
          <Plus size={15} /> Create Batch
        </button>
      </div>

      <div className="rounded-[16px] border overflow-hidden" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        {batches.length === 0 ? <EmptyState title="No batches yet" /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)", background: "rgba(255,255,255,0.02)" }}>
                  {["Batch","Programme","Mentor","Start","End","Students","Status",""].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold font-heading" style={{ color: "var(--text-muted)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {batches.map((b) => (
                  <tr key={b.id} style={{ borderBottom: "1px solid var(--border)" }} className="last:border-b-0">
                    <td className="px-4 py-3"><p className="text-white text-xs font-medium">{b.name}</p><p className="text-[10px]" style={{ color: "var(--text-muted)" }}>{b.id}</p></td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{b.programme}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{b.mentor}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{b.startDate}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{b.endDate}</td>
                    <td className="px-4 py-3 text-xs text-white">{b.students}</td>
                    <td className="px-4 py-3"><StatusBadge status={b.status} /></td>
                    <td className="px-4 py-3">
                      <button onClick={() => { setForm({ name:b.name,programme:b.programme,mentor:b.mentor,startDate:b.startDate,endDate:b.endDate,status:b.status }); setEditBatch(b); }} className="p-1.5 rounded-lg transition-colors" style={{ color: "var(--text-muted)" }} onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}><Edit2 size={13} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal open={editBatch !== null} onClose={() => setEditBatch(null)} title={editBatch?.id ? "Edit Batch" : "Create Batch"} size="md">
        <div className="flex flex-col gap-4">
          {[["name","Batch Name"],["programme","Programme"],["mentor","Assigned Mentor"],["startDate","Start Date","date"],["endDate","End Date","date"]].map(([name,label,type]) => (
            <div key={name}>
              <label className="block text-xs font-medium text-white mb-1.5">{label}</label>
              <input type={type||"text"} value={form[name]||""} onChange={(e) => setForm((p) => ({ ...p, [name]: e.target.value }))} className="input-field text-xs" />
            </div>
          ))}
          <div>
            <label className="block text-xs font-medium text-white mb-1.5">Status</label>
            <select value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))} className="input-field text-xs">
              {["Upcoming","Active","Completed"].map((s) => <option key={s} value={s} style={{ background: "#1A1A2E" }}>{s}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-3 justify-end mt-6">
          <button onClick={() => setEditBatch(null)} className="btn-secondary text-sm px-4 py-2">Cancel</button>
          <button onClick={handleSave} className="btn-primary text-sm px-4 py-2">Save Batch</button>
        </div>
      </Modal>
    </div>
  );
}
