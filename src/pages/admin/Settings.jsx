import { useState } from "react";
import { Save, Eye, EyeOff } from "lucide-react";

export default function Settings() {
  const [profile,  setProfile]  = useState({ name: "Admin User", email: "admin@growmore.in" });
  const [passwords, setPasswords] = useState({ current:"", newPass:"", confirm:"" });
  const [showPass,  setShowPass]  = useState({ current:false, newPass:false, confirm:false });
  const [notifs,    setNotifs]    = useState({ newApplication:true, newStudent:true, paymentAlert:false, dailyReport:false });
  const [saved,     setSaved]     = useState("");

  const handleSave = (section) => {
    setSaved(section);
    setTimeout(() => setSaved(""), 2000);
  };

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div>
        <h2 className="font-heading font-semibold text-white text-xl">Settings</h2>
        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>Demonstration UI — no real changes are saved.</p>
      </div>

      {/* Profile */}
      <div className="rounded-[16px] border p-5" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        <h3 className="font-heading font-semibold text-white text-base mb-5">Admin Profile</h3>
        <div className="flex flex-col gap-4 mb-5">
          {[["name","Full Name","text"],["email","Email Address","email"]].map(([name,label,type]) => (
            <div key={name}>
              <label className="block text-xs font-medium text-white mb-1.5">{label}</label>
              <input type={type} value={profile[name]} onChange={(e) => setProfile((p) => ({ ...p, [name]: e.target.value }))} className="input-field text-sm" />
            </div>
          ))}
        </div>
        <button onClick={() => handleSave("profile")} className="btn-primary text-sm">
          <Save size={14} /> {saved === "profile" ? "Saved!" : "Save Profile"}
        </button>
      </div>

      {/* Change password */}
      <div className="rounded-[16px] border p-5" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        <h3 className="font-heading font-semibold text-white text-base mb-5">Change Password</h3>
        <div className="flex flex-col gap-4 mb-5">
          {[["current","Current Password"],["newPass","New Password"],["confirm","Confirm New Password"]].map(([name,label]) => (
            <div key={name}>
              <label className="block text-xs font-medium text-white mb-1.5">{label}</label>
              <div className="relative">
                <input type={showPass[name] ? "text" : "password"} value={passwords[name]} onChange={(e) => setPasswords((p) => ({ ...p, [name]: e.target.value }))} placeholder="••••••••" className="input-field text-sm pr-11" />
                <button type="button" onClick={() => setShowPass((p) => ({ ...p, [name]: !p[name] }))} className="absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors" style={{ color: "var(--text-muted)" }}>
                  {showPass[name] ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
          ))}
        </div>
        <button onClick={() => handleSave("password")} className="btn-primary text-sm">
          <Save size={14} /> {saved === "password" ? "Saved!" : "Update Password"}
        </button>
      </div>

      {/* Notifications */}
      <div className="rounded-[16px] border p-5" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        <h3 className="font-heading font-semibold text-white text-base mb-5">Notification Preferences</h3>
        <div className="flex flex-col gap-4">
          {[["newApplication","New application submitted"],["newStudent","New student registered"],["paymentAlert","Payment alerts"],["dailyReport","Daily summary report"]].map(([key,label]) => (
            <label key={key} className="flex items-center justify-between gap-4 cursor-pointer">
              <span className="text-sm" style={{ color: "var(--text-muted)" }}>{label}</span>
              <button
                role="switch" aria-checked={notifs[key]}
                onClick={() => setNotifs((p) => ({ ...p, [key]: !p[key] }))}
                className="relative w-10 h-5 rounded-full transition-all"
                style={{ background: notifs[key] ? "var(--primary)" : "rgba(255,255,255,0.1)" }}
              >
                <span className="absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all" style={{ left: notifs[key] ? "calc(100% - 18px)" : "2px" }} />
              </button>
            </label>
          ))}
        </div>
        <button onClick={() => handleSave("notifs")} className="btn-primary text-sm mt-5">
          <Save size={14} /> {saved === "notifs" ? "Saved!" : "Save Preferences"}
        </button>
      </div>
    </div>
  );
}
