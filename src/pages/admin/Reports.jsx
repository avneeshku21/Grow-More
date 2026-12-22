import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";
import { monthlyTrend, programmeEnrollment } from "../../data/adminData";

const completionData = [
  { name:"Web Dev",           completed:12, inProgress:6, dropped:0 },
  { name:"Data Science",      completed:8,  inProgress:7, dropped:1 },
  { name:"Digital Marketing", completed:10, inProgress:2, dropped:0 },
  { name:"UI/UX Design",      completed:5,  inProgress:4, dropped:0 },
];

const certStats = [
  { month:"Sep", issued:4 },
  { month:"Oct", issued:7 },
  { month:"Nov", issued:12 },
  { month:"Dec", issued:9 },
];

export default function Reports() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="font-heading font-semibold text-white text-xl">Reports &amp; Analytics</h2>
        <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>All charts and figures are demonstration data only.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Monthly registrations */}
        <div className="rounded-[16px] border p-5" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
          <h3 className="font-heading font-semibold text-white text-sm mb-5">Monthly Registrations &amp; Enrollments</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill:"#A0A0AC", fontSize:11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill:"#A0A0AC", fontSize:11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background:"#1A1A2E", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"10px", fontSize:12 }} labelStyle={{ color:"#fff" }} />
              <Bar dataKey="registrations" name="Registrations" fill="#5541F8" radius={[4,4,0,0]} />
              <Bar dataKey="enrollments"   name="Enrollments"   fill="#7B6CF6" radius={[4,4,0,0]} />
              <Legend wrapperStyle={{ fontSize:11, color:"#A0A0AC" }} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Programme enrollment */}
        <div className="rounded-[16px] border p-5" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
          <h3 className="font-heading font-semibold text-white text-sm mb-5">Enrolment by Programme</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={programmeEnrollment} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                {programmeEnrollment.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background:"#1A1A2E", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"10px", fontSize:12 }} />
              <Legend wrapperStyle={{ fontSize:11, color:"#A0A0AC" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Programme completion */}
        <div className="rounded-[16px] border p-5" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
          <h3 className="font-heading font-semibold text-white text-sm mb-5">Programme Completion Status</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={completionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" tick={{ fill:"#A0A0AC", fontSize:10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill:"#A0A0AC", fontSize:11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background:"#1A1A2E", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"10px", fontSize:12 }} labelStyle={{ color:"#fff" }} />
              <Bar dataKey="completed"  name="Completed"   fill="#22C55E" radius={[4,4,0,0]} />
              <Bar dataKey="inProgress" name="In Progress" fill="#7B6CF6" radius={[4,4,0,0]} />
              <Legend wrapperStyle={{ fontSize:11, color:"#A0A0AC" }} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Certificates issued */}
        <div className="rounded-[16px] border p-5" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
          <h3 className="font-heading font-semibold text-white text-sm mb-5">Certificates Issued Per Month</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={certStats}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill:"#A0A0AC", fontSize:11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill:"#A0A0AC", fontSize:11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background:"#1A1A2E", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"10px", fontSize:12 }} labelStyle={{ color:"#fff" }} />
              <Line type="monotone" dataKey="issued" name="Certificates" stroke="#7B6CF6" strokeWidth={2} dot={{ fill:"#7B6CF6", r:4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
