import { useState } from "react";
import { Plus, Edit2 } from "lucide-react";
import StatusBadge from "../../components/admin/StatusBadge";
import Modal from "../../components/admin/Modal";
import { mentors as initialMentors } from "../../data/adminData";

const BLANK = { name:"", email:"", expertise:"", status:"Active" };

export default function Mentors() {
  const [mentors, setMentors] = useState(initialMentors);
  const [editModal,setEditModal] = useState(null);
  const [form,     setForm]     = useState(BLANK);

  const handleSave = () => {
    if (!form.name.trim()) return;
    if (editModal?.id) {
      setMentors((p) => p.map((m) => m.id === editModal.id ? { ...m, ...form } : m));
    } else {
      setMentors((p) => [...p, { ...BLANK, ...form, id: "MNT" + Date.now(), batches: [], students: 0 }]);
    }
    setEditModal(null);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-heading font-semibold text-white text-xl">Mentors &amp; Trainers</h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{mentors.length} mentors (demonstration data)</p>
        </div>
        <button onClick={() => { setForm(BLANK); setEditModal({}); }} className="btn-primary text-sm self-start sm:self-auto">
          <Plus size={15} /> Add Mentor
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mentors.map((m) => (
          <div key={m.id} className="rounded-[16px] border p-5" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold font-heading" style={{ background: "var(--primary)" }}>
                  {m.name.charAt(0)}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{m.name}</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>{m.email}</p>
                </div>
              </div>
              <StatusBadge status={m.status} />
            </div>
            <p className="text-xs mb-3" style={{ color: "var(--text-muted)" }}>
              <strong className="text-white">Expertise:</strong> {m.expertise}
            </p>
            <div className="flex items-center justify-between text-xs">
              <span style={{ color: "var(--text-muted)" }}>Batches: <strong className="text-white">{m.batches.length}</strong></span>
              <span style={{ color: "var(--text-muted)" }}>Students: <strong className="text-white">{m.students}</strong></span>
            </div>
            <div className="flex gap-2 mt-4 pt-3 border-t" style={{ borderColor: "var(--border)" }}>
              <button onClick={() => { setForm({ name:m.name,email:m.email,expertise:m.expertise,status:m.status }); setEditModal(m); }}
                className="btn-secondary text-xs px-3 py-1.5 w-full justify-center"><Edit2 size={12} /> Edit</button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={editModal !== null} onClose={() => setEditModal(null)} title={editModal?.id ? "Edit Mentor" : "Add Mentor"} size="sm">
        <div className="flex flex-col gap-4">
          {[["name","Full Name"],["email","Email Address"],["expertise","Area of Expertise"]].map(([name,label]) => (
            <div key={name}>
              <label className="block text-xs font-medium text-white mb-1.5">{label}</label>
              <input type={name === "email" ? "email" : "text"} value={form[name]||""} onChange={(e) => setForm((p) => ({ ...p, [name]: e.target.value }))} className="input-field text-xs" />
            </div>
          ))}
          <div>
            <label className="block text-xs font-medium text-white mb-1.5">Status</label>
            <select value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))} className="input-field text-xs">
              {["Active","Inactive"].map((s) => <option key={s} value={s} style={{ background: "#1A1A2E" }}>{s}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-3 justify-end mt-6">
          <button onClick={() => setEditModal(null)} className="btn-secondary text-sm px-4 py-2">Cancel</button>
          <button onClick={handleSave} className="btn-primary text-sm px-4 py-2">Save</button>
        </div>
      </Modal>
    </div>
  );
}
