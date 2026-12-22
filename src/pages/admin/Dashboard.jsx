/**
 * Dashboard.jsx — Admin overview with stats, charts, activity and pending actions.
 */
import { Users, BookOpen, Layers, FileText, Clock, UserPlus, Award, ClipboardList } from "lucide-react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, PieChart, Pie, Legend,
} from "recharts";
import StatCard    from "../../components/admin/StatCard";
import StatusBadge from "../../components/admin/StatusBadge";
import {
  dashboardStats, monthlyTrend, programmeEnrollment,
  recentActivity, pendingActions,
} from "../../data/adminData";

/* Activity icon */
const ACTIVITY_ICONS = {
  registration: UserPlus,
  application:  FileText,
  submission:   ClipboardList,
  certificate:  Award,
};

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-6">
      {/* Demo label */}
      <div
        className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-lg text-xs border"
        style={{ background: "rgba(245,158,11,0.08)", borderColor: "rgba(245,158,11,0.3)", color: "#F59E0B" }}
      >
        ⚠ Demonstration data — not real student records
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Students"        value={dashboardStats.totalStudents}       subtitle="Registered on platform"  icon={Users}    accentColor="#5541F8" />
        <StatCard title="Active Enrollments"    value={dashboardStats.activeEnrollments}   subtitle="Currently enrolled"      icon={BookOpen}  accentColor="#22C55E" />
        <StatCard title="Active Programmes"     value={dashboardStats.activeProgrammes}    subtitle="Programmes running now"  icon={Layers}   accentColor="#06B6D4" />
        <StatCard title="Pending Applications"  value={dashboardStats.pendingApplications} subtitle="Awaiting review"         icon={FileText}  accentColor="#F59E0B" />
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-5 gap-5">
        {/* Monthly trend — takes 3 cols */}
        <div
          className="lg:col-span-3 rounded-[16px] border p-5"
          style={{ background: "var(--surface)", borderColor: "var(--border)" }}
        >
          <h3 className="font-heading font-semibold text-white text-sm mb-5">Student Registrations &amp; Enrollments</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyTrend} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: "#A0A0AC", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#A0A0AC", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "#1A1A2E", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", fontSize: 12 }}
                labelStyle={{ color: "#fff" }}
              />
              <Bar dataKey="registrations" name="Registrations" fill="#5541F8" radius={[4,4,0,0]} />
              <Bar dataKey="enrollments"   name="Enrollments"   fill="#7B6CF6" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Programme breakdown — takes 2 cols */}
        <div
          className="lg:col-span-2 rounded-[16px] border p-5"
          style={{ background: "var(--surface)", borderColor: "var(--border)" }}
        >
          <h3 className="font-heading font-semibold text-white text-sm mb-5">Enrollment by Programme</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={programmeEnrollment}
                cx="50%" cy="50%"
                innerRadius={55} outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {programmeEnrollment.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: "#1A1A2E", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", fontSize: 12 }}
              />
            </PieChart>
          </ResponsiveContainer>
          {/* Legend */}
          <div className="flex flex-col gap-1.5 mt-2">
            {programmeEnrollment.map((e) => (
              <div key={e.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: e.color }} />
                  {e.name}
                </span>
                <span className="text-white font-medium">{e.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row: activity + pending actions */}
      <div className="grid lg:grid-cols-5 gap-5">
        {/* Recent activity */}
        <div
          className="lg:col-span-3 rounded-[16px] border p-5"
          style={{ background: "var(--surface)", borderColor: "var(--border)" }}
        >
          <h3 className="font-heading font-semibold text-white text-sm mb-4">Recent Activity</h3>
          <div className="flex flex-col gap-3">
            {recentActivity.map((item) => {
              const Icon = ACTIVITY_ICONS[item.type] || FileText;
              return (
                <div key={item.id} className="flex items-start gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: "rgba(85,65,248,0.12)" }}
                  >
                    <Icon size={14} style={{ color: "var(--accent)" }} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-white leading-snug">{item.text}</p>
                    <p className="text-[10px] mt-0.5 flex items-center gap-1" style={{ color: "var(--text-muted)" }}>
                      <Clock size={10} /> {item.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pending actions */}
        <div
          className="lg:col-span-2 rounded-[16px] border p-5"
          style={{ background: "var(--surface)", borderColor: "var(--border)" }}
        >
          <h3 className="font-heading font-semibold text-white text-sm mb-4">Pending Actions</h3>
          <div className="flex flex-col gap-3">
            {pendingActions.map((action) => (
              <div
                key={action.id}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl border"
                style={{ borderColor: "var(--border)", background: "rgba(255,255,255,0.02)" }}
              >
                <p className="text-xs text-white">{action.label}</p>
                <span
                  className="font-heading font-bold text-sm px-2.5 py-0.5 rounded-full"
                  style={{ background: "rgba(245,158,11,0.15)", color: "#F59E0B" }}
                >
                  {action.count}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-5">
            <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>
              All counts are demonstration data only.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
