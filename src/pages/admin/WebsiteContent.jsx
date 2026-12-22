import { useState } from "react";
import { Save, Eye } from "lucide-react";

const SECTIONS = [
  { id:"hero",    label:"Homepage Banner",  fields:[{name:"heading",label:"Heading",large:true},{name:"subtext",label:"Subtext"},{name:"btnText",label:"Primary Button Text"}],  defaults:{ heading:"Build the Skills Employers Actually Want", subtext:"Structured internship programmes, real project experience, and verifiable certificates.", btnText:"Explore Programmes" } },
  { id:"about",   label:"About Us Content", fields:[{name:"title",label:"Page Title"},{name:"mission",label:"Mission Statement",large:true},{name:"vision",label:"Vision Statement",large:true}], defaults:{ title:"About Grow More", mission:"To bridge the gap between academic education and industry expectations.", vision:"To be a trusted partner for students, colleges, and employers." } },
  { id:"contact", label:"Contact Info",     fields:[{name:"email",label:"Email"},{name:"phone",label:"Phone"},{name:"address",label:"Address"}], defaults:{ email:"contact@growmore.in", phone:"+91 XXXXX XXXXX", address:"India" } },
];

export default function WebsiteContent() {
  const [active,  setActive]  = useState("hero");
  const [forms,   setForms]   = useState(() => Object.fromEntries(SECTIONS.map((s) => [s.id, { ...s.defaults }])));
  const [saved,   setSaved]   = useState(null);

  const section = SECTIONS.find((s) => s.id === active);

  const handleSave = () => {
    setSaved(active);
    setTimeout(() => setSaved(null), 2000);
  };

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-heading font-semibold text-white text-xl">Website Content Management</h2>
        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>Edit UI only — no real content publishing in this phase.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-5">
        {/* Section tabs */}
        <div className="lg:w-52 shrink-0 flex flex-col gap-1">
          {SECTIONS.map((s) => (
            <button key={s.id} onClick={() => setActive(s.id)}
              className="text-left px-4 py-3 rounded-xl text-sm transition-all"
              style={active === s.id ? { background:"var(--primary)", color:"#fff" } : { background:"rgba(255,255,255,0.03)", color:"var(--text-muted)", border:"1px solid var(--border)" }}>
              {s.label}
            </button>
          ))}
        </div>

        {/* Editor */}
        <div className="flex-1 rounded-[16px] border p-5" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
          <h3 className="font-heading font-semibold text-white text-base mb-5">{section.label}</h3>
          <div className="flex flex-col gap-4 mb-6">
            {section.fields.map((f) => (
              <div key={f.name}>
                <label className="block text-xs font-medium text-white mb-1.5">{f.label}</label>
                {f.large ? (
                  <textarea rows={4} value={forms[active][f.name]||""} onChange={(e) => setForms((p) => ({ ...p, [active]: { ...p[active], [f.name]: e.target.value } }))} className="input-field text-sm resize-none" />
                ) : (
                  <input type="text" value={forms[active][f.name]||""} onChange={(e) => setForms((p) => ({ ...p, [active]: { ...p[active], [f.name]: e.target.value } }))} className="input-field text-sm" />
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <button onClick={handleSave} className="btn-primary text-sm">
              <Save size={14} />
              {saved === active ? "Saved!" : "Save Changes"}
            </button>
            <button className="btn-secondary text-sm"><Eye size={14} /> Preview</button>
          </div>
          <p className="text-xs mt-4" style={{ color: "rgba(160,160,172,0.4)" }}>Demonstration only — changes are not published to the live site.</p>
        </div>
      </div>
    </div>
  );
}
