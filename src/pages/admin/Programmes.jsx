/**
 * Programmes.jsx (Admin) — Manage internship programmes: list, add, edit, delete, publish.
 */
import { useState } from "react";
import { Plus, Edit2, Trash2, Eye, EyeOff, Search } from "lucide-react";
import StatusBadge from "../../components/admin/StatusBadge";
import Modal from "../../components/admin/Modal";
import ConfirmationDialog from "../../components/admin/ConfirmationDialog";
import EmptyState from "../../components/admin/EmptyState";
import { programmes as initialProgs, CATEGORIES } from "../../data/programmes";

// Extend public data with admin-only fields
const toAdminProg = (p, i) => ({
  ...p,
  startDate: "2025-01-15",
  deadline: "2025-01-10",
  seats: 20,
  published: i < 4,
});

const BLANK_FORM = { title:"", category:"", shortDescription:"", duration:"", fee:"", eligibility:"", startDate:"", deadline:"", seats:"" };

export default function AdminProgrammes() {
  const [progs,     setProgs]     = useState(initialProgs.map(toAdminProg));
  const [search,    setSearch]    = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [editProg,  setEditProg]  = useState(null); // null = closed, {} = new, {...} = edit
  const [deleteProg,setDeleteProg]= useState(null);
  const [form,      setForm]      = useState(BLANK_FORM);

  const filtered = progs.filter((p) => {
    const q = search.toLowerCase();
    return (
      (p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)) &&
      (catFilter === "All" || p.category === catFilter)
    );
  });

  const openAdd  = ()  => { setForm(BLANK_FORM); setEditProg({}); };
  const openEdit = (p) => { setForm({ title: p.title, category: p.category, shortDescription: p.shortDescription, duration: p.duration, fee: p.fee, eligibility: p.eligibility, startDate: p.startDate, deadline: p.deadline, seats: p.seats }); setEditProg(p); };

  const handleSave = () => {
    if (!form.title.trim()) return;
    if (editProg?.id) {
      setProgs((prev) => prev.map((p) => p.id === editProg.id ? { ...p, ...form } : p));
    } else {
      setProgs((prev) => [...prev, { ...BLANK_FORM, ...form, id: "new-" + Date.now(), skills: [], published: false }]);
    }
    setEditProg(null);
  };

  const handleDelete = () => {
    if (deleteProg) setProgs((prev) => prev.filter((p) => p.id !== deleteProg.id));
  };

  const togglePublish = (id) => {
    setProgs((prev) => prev.map((p) => p.id === id ? { ...p, published: !p.published } : p));
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-heading font-semibold text-white text-xl">Internship Programmes</h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{progs.length} programmes (demonstration data)</p>
        </div>
        <button onClick={openAdd} className="btn-primary text-sm self-start sm:self-auto">
          <Plus size={15} /> Add Programme
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 p-4 rounded-[14px] border" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-muted)" }} />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search programmes..." className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border" style={{ background: "rgba(255,255,255,0.04)", borderColor: "var(--border)", color: "var(--text)" }} />
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", ...CATEGORIES.filter((c) => c !== "All")].map((c) => (
            <button key={c} onClick={() => setCatFilter(c)} className="px-3 py-1.5 text-xs rounded-full border transition-all"
              style={catFilter === c ? { background: "var(--primary)", borderColor: "var(--primary)", color: "#fff" } : { background: "transparent", borderColor: "var(--border)", color: "var(--text-muted)" }}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-[16px] border overflow-hidden" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        {filtered.length === 0 ? (
          <EmptyState title="No programmes found" action={<button onClick={openAdd} className="btn-primary text-sm"><Plus size={14} /> Add Programme</button>} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)", background: "rgba(255,255,255,0.02)" }}>
                  {["Programme","Category","Duration","Fee","Seats","Status","Actions"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold font-heading" style={{ color: "var(--text-muted)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((prog) => (
                  <tr key={prog.id} style={{ borderBottom: "1px solid var(--border)" }} className="last:border-b-0">
                    <td className="px-4 py-3">
                      <p className="text-white text-xs font-medium">{prog.title}</p>
                      <p className="text-[10px] mt-0.5 line-clamp-1" style={{ color: "var(--text-muted)" }}>{prog.shortDescription}</p>
                    </td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{prog.category}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{prog.duration}</td>
                    <td className="px-4 py-3 text-xs text-white">{prog.fee}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: "var(--text-muted)" }}>{prog.seats}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={prog.published ? "Active" : "Pending"} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(prog)} className="p-1.5 rounded-lg transition-colors" title="Edit" style={{ color: "var(--text-muted)" }} onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}><Edit2 size={13} /></button>
                        <button onClick={() => togglePublish(prog.id)} className="p-1.5 rounded-lg transition-colors" title={prog.published ? "Unpublish" : "Publish"} style={{ color: "var(--text-muted)" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#F59E0B")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}>{prog.published ? <EyeOff size={13} /> : <Eye size={13} />}</button>
                        <button onClick={() => setDeleteProg(prog)} className="p-1.5 rounded-lg transition-colors" title="Delete" style={{ color: "var(--text-muted)" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#F87171")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}><Trash2 size={13} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal open={editProg !== null} onClose={() => setEditProg(null)} title={editProg?.id ? "Edit Programme" : "Add Programme"} size="lg">
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { name:"title",            label:"Programme Name",    span:2 },
            { name:"category",         label:"Category" },
            { name:"duration",         label:"Duration" },
            { name:"fee",              label:"Fee" },
            { name:"seats",            label:"Available Seats" },
            { name:"eligibility",      label:"Eligibility",      span:2 },
            { name:"startDate",        label:"Start Date",        type:"date" },
            { name:"deadline",         label:"Application Deadline",type:"date" },
            { name:"shortDescription", label:"Short Description", span:2, textarea:true },
          ].map(({ name, label, span, type, textarea }) => (
            <div key={name} className={span === 2 ? "sm:col-span-2" : ""}>
              <label className="block text-xs font-medium text-white mb-1.5">{label}</label>
              {textarea ? (
                <textarea
                  rows={3} value={form[name] || ""}
                  onChange={(e) => setForm((p) => ({ ...p, [name]: e.target.value }))}
                  className="input-field text-xs resize-none"
                />
              ) : (
                <input
                  type={type || "text"} value={form[name] || ""}
                  onChange={(e) => setForm((p) => ({ ...p, [name]: e.target.value }))}
                  className="input-field text-xs"
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex gap-3 justify-end mt-6">
          <button onClick={() => setEditProg(null)} className="btn-secondary text-sm px-4 py-2">Cancel</button>
          <button onClick={handleSave} className="btn-primary text-sm px-4 py-2">Save Programme</button>
        </div>
      </Modal>

      {/* Delete confirmation */}
      <ConfirmationDialog
        open={!!deleteProg} onClose={() => setDeleteProg(null)} onConfirm={handleDelete}
        title="Delete Programme?" dangerous
        description={`Delete "${deleteProg?.title}"? This is a demonstration action — no real data will be deleted.`}
        confirmLabel="Delete"
      />
    </div>
  );
}
