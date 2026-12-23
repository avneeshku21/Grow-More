/**
 * VisionMissionSection.jsx
 * Homepage section — Our Vision & Our Mission for Animeria Institute.
 *
 * Layout (desktop): Vision card (left ~42%) | Mission panel (right)
 * Layout (mobile):  Stacked vertically
 *
 * Uses scroll-triggered fade-up via IntersectionObserver + inline transitions.
 * No external animation libraries needed beyond what is already installed.
 */

import { useRef, useEffect, useState } from "react";
import {
  Eye,
  Target,
  BookOpen,
  Wrench,
  Cpu,
  TrendingUp,
  Users,
  GraduationCap,
  Rocket,
  Star,
  Zap,
  Quote,
} from "lucide-react";

/* ══════════════════════════════════════════════════════════════════════
   DATA — edit this object to update all copy without touching JSX
   ══════════════════════════════════════════════════════════════════════ */

const VISION = {
  badge:   "Our Vision",
  heading: ["Creating Opportunities.", "Building Skills.", "Shaping the Future."],
  body: [
    "At Animeria, we dream of creating a world where education, technology, talent, and business come together.",
    "Our vision is to make learning meaningful, help people build successful careers, support businesses in growing, and create opportunities that make a real difference.",
    "We want to build an ecosystem where individuals and organizations can learn, grow, innovate, and achieve more — not just today, but for generations to come.",
  ],
};

const MISSION = {
  badge:    "Our Mission",
  heading:  "Helping People Learn, Grow, and Succeed.",
  body:     "We believe everyone deserves the opportunity to learn new skills, discover their potential, and build a better future.",
};

/** Three pillars displayed inside the Vision card */
const PILLARS = [
  { label: "LEARN",   desc: "Gain knowledge and practical skills.",  color: "#7B6CF6" },
  { label: "GROW",    desc: "Build confidence and careers.",         color: "#22C55E" },
  { label: "ACHIEVE", desc: "Turn opportunities into success.",      color: "#F59E0B" },
];

/** Eight mission points — icon, accent color, title, short description */
const MISSION_POINTS = [
  {
    icon:  BookOpen,
    color: "#7B6CF6",
    title: "Make Education Accessible",
    desc:  "Bring quality education and practical skill development within everyone's reach.",
  },
  {
    icon:  Wrench,
    color: "#5541F8",
    title: "Build Real-World Skills",
    desc:  "Provide hands-on, career-focused training through practical learning and industry-based projects.",
  },
  {
    icon:  Cpu,
    color: "#06B6D4",
    title: "Prepare for the Future",
    desc:  "Help students and professionals understand emerging technologies like AI and digital innovation.",
  },
  {
    icon:  TrendingUp,
    color: "#22C55E",
    title: "Help Businesses Grow",
    desc:  "Deliver reliable IT, web development, and digital marketing solutions.",
  },
  {
    icon:  Users,
    color: "#EC4899",
    title: "Connect Talent with Opportunities",
    desc:  "Support organizations with skilled, trained professionals and recruitment solutions.",
  },
  {
    icon:  GraduationCap,
    color: "#F59E0B",
    title: "Open Doors to Higher Education",
    desc:  "Help learners explore degree and diploma opportunities through UGC-approved partner universities.",
  },
  {
    icon:  Rocket,
    color: "#EF4444",
    title: "Support Entrepreneurs",
    desc:  "Guide startups and businesses with practical advice, planning, and professional consultation.",
  },
  {
    icon:  Star,
    color: "#10B981",
    title: "Create Lasting Impact",
    desc:  "Build a trusted organization based on honesty, continuous learning, and innovation.",
  },
];

const TAGLINE = "Learn Today. Build Tomorrow. Grow Together.";

/* ══════════════════════════════════════════════════════════════════════
   HOOK — triggers fade-up once element enters the viewport
   ══════════════════════════════════════════════════════════════════════ */

function useFadeInUp(threshold = 0.08) {
  const ref     = useRef(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Skip for users who prefer reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVis(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVis(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, vis };
}

/* ══════════════════════════════════════════════════════════════════════
   FADE WRAPPER — wraps any child with an animated entrance
   ══════════════════════════════════════════════════════════════════════ */

function FadeUp({ children, delay = 0, className = "", style: extraStyle = {} }) {
  const { ref, vis } = useFadeInUp();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...extraStyle,
        opacity:    vis ? 1 : 0,
        transform:  vis ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   SUB-COMPONENTS
   ══════════════════════════════════════════════════════════════════════ */

/** Gradient text span helper */
function GradientText({ children, from = "#5541F8", to = "#7B6CF6" }) {
  return (
    <span
      style={{
        background:             `linear-gradient(90deg, ${from}, ${to})`,
        WebkitBackgroundClip:   "text",
        WebkitTextFillColor:    "transparent",
        backgroundClip:         "text",
      }}
    >
      {children}
    </span>
  );
}

/** Left panel: OUR VISION card */
function VisionCard() {
  return (
    <FadeUp
      delay={80}
      className="flex"
      style={{ height: "100%" }}
    >
      <div
        className="rounded-[22px] border overflow-hidden flex flex-col w-full"
        style={{
          background:  "var(--surface)",
          borderColor: "rgba(123,108,246,0.3)",
        }}
      >
        {/* Accent stripe at the very top */}
        <div
          className="h-[3px] w-full flex-shrink-0"
          style={{ background: "linear-gradient(90deg, #5541F8 0%, #7B6CF6 50%, #22C55E 100%)" }}
        />

        <div className="flex flex-col flex-1 p-7 gap-7">

          {/* Badge row */}
          <div className="flex items-center gap-3">
            <span
              className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl"
              style={{ background: "rgba(85,65,248,0.18)" }}
            >
              <Eye size={19} style={{ color: "var(--accent)" }} />
            </span>
            <div>
              <span
                className="text-[11px] font-bold tracking-[0.18em] uppercase block"
                style={{ color: "var(--accent)" }}
              >
                {VISION.badge}
              </span>
              <span
                className="text-[10px] tracking-wide"
                style={{ color: "var(--text-muted)" }}
              >
                Animeria Institute
              </span>
            </div>
          </div>

          {/* Heading — gradient on key words */}
          <h3 className="font-heading font-bold text-2xl sm:text-[1.65rem] leading-[1.3] text-white">
            <GradientText from="#5541F8" to="#7B6CF6">Creating Opportunities.</GradientText>
            <br />
            <GradientText from="#7B6CF6" to="#22C55E">Building Skills.</GradientText>
            <br />
            <GradientText from="#22C55E" to="#5541F8">Shaping the Future.</GradientText>
          </h3>

          {/* Body paragraphs */}
          <div className="flex flex-col gap-4 flex-1">
            {VISION.body.map((para, i) => (
              <p
                key={i}
                className="text-sm leading-[1.75]"
                style={{ color: "var(--text-muted)" }}
              >
                {para}
              </p>
            ))}
          </div>

          {/* LEARN · GROW · ACHIEVE pillars */}
          <div className="grid grid-cols-3 gap-3 mt-auto pt-2">
            {PILLARS.map(({ label, desc, color }) => (
              <div
                key={label}
                className="rounded-[14px] p-3.5 text-center border cursor-default"
                style={{
                  background:  `${color}12`,
                  borderColor: `${color}30`,
                  transition:  "transform 0.25s ease, box-shadow 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform  = "translateY(-3px)";
                  e.currentTarget.style.boxShadow  = `0 8px 24px ${color}25`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform  = "translateY(0)";
                  e.currentTarget.style.boxShadow  = "none";
                }}
              >
                <div
                  className="text-[11px] font-extrabold tracking-[0.14em] mb-1.5"
                  style={{ color }}
                >
                  {label}
                </div>
                <div
                  className="text-[10px] leading-[1.5]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {desc}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </FadeUp>
  );
}

/** Single mission point card */
function MissionCard({ icon: Icon, color, title, desc, delay }) {
  return (
    <FadeUp delay={delay}>
      <div
        className="flex gap-3.5 p-4 rounded-[14px] border h-full"
        style={{
          background:  "var(--surface)",
          borderColor: "var(--border)",
          transition:  "border-color 0.25s ease, background 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = `${color}50`;
          e.currentTarget.style.background  = `${color}0a`;
          e.currentTarget.style.transform   = "translateY(-2px)";
          e.currentTarget.style.boxShadow   = `0 8px 24px ${color}18`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "var(--border)";
          e.currentTarget.style.background  = "var(--surface)";
          e.currentTarget.style.transform   = "translateY(0)";
          e.currentTarget.style.boxShadow   = "none";
        }}
      >
        {/* Icon */}
        <span
          className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-xl mt-0.5"
          style={{ background: `${color}1a` }}
        >
          <Icon size={16} style={{ color }} />
        </span>

        {/* Text */}
        <div>
          <h4 className="text-sm font-semibold text-white mb-1 leading-snug">{title}</h4>
          <p className="text-xs leading-[1.65]" style={{ color: "var(--text-muted)" }}>{desc}</p>
        </div>
      </div>
    </FadeUp>
  );
}

/** Right panel: OUR MISSION header + cards grid */
function MissionPanel() {
  return (
    <div className="flex flex-col gap-6">

      {/* Mission header */}
      <FadeUp delay={150}>
        <div className="flex items-center gap-3 mb-4">
          <span
            className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl"
            style={{ background: "rgba(34,197,94,0.15)" }}
          >
            <Target size={19} style={{ color: "#22C55E" }} />
          </span>
          <div>
            <span
              className="text-[11px] font-bold tracking-[0.18em] uppercase block"
              style={{ color: "#22C55E" }}
            >
              {MISSION.badge}
            </span>
            <span
              className="text-[10px] tracking-wide"
              style={{ color: "var(--text-muted)" }}
            >
              Animeria Institute
            </span>
          </div>
        </div>

        <h3 className="font-heading font-bold text-2xl sm:text-[1.65rem] leading-snug text-white mb-3">
          Helping People{" "}
          <GradientText from="#5541F8" to="#22C55E">Learn, Grow,</GradientText>
          {" "}and Succeed.
        </h3>

        <p className="text-sm leading-[1.75]" style={{ color: "var(--text-muted)" }}>
          {MISSION.body}
        </p>
      </FadeUp>

      {/* 2-column mission cards grid */}
      <div className="grid sm:grid-cols-2 gap-3">
        {MISSION_POINTS.map((point, i) => (
          <MissionCard
            key={point.title}
            {...point}
            delay={220 + i * 55}
          />
        ))}
      </div>
    </div>
  );
}

/** Full-width closing tagline strip */
function TaglineBar() {
  return (
    <FadeUp delay={160} className="mt-10">
      <div
        className="rounded-[20px] border px-6 py-10 text-center relative overflow-hidden"
        style={{
          background:  "linear-gradient(135deg, rgba(85,65,248,0.14) 0%, rgba(123,108,246,0.07) 50%, rgba(34,197,94,0.07) 100%)",
          borderColor: "rgba(123,108,246,0.25)",
        }}
      >
        {/* Decorative background quote */}
        <div
          className="absolute -top-2 left-5 select-none pointer-events-none"
          style={{ opacity: 0.04 }}
        >
          <Quote size={96} style={{ color: "var(--accent)" }} />
        </div>
        <div
          className="absolute -bottom-2 right-5 select-none pointer-events-none rotate-180"
          style={{ opacity: 0.04 }}
        >
          <Quote size={96} style={{ color: "var(--accent)" }} />
        </div>

        {/* Tagline text */}
        <p
          className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl relative z-10 leading-snug"
          style={{
            background:           "linear-gradient(90deg, #FFFFFF 0%, #7B6CF6 40%, #22C55E 70%, #FFFFFF 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor:  "transparent",
            backgroundClip:       "text",
          }}
        >
          {TAGLINE}
        </p>
      </div>
    </FadeUp>
  );
}

/* ══════════════════════════════════════════════════════════════════════
   MAIN EXPORT
   ══════════════════════════════════════════════════════════════════════ */

export default function VisionMissionSection() {
  return (
    <section
      className="section-padding"
      style={{
        background: "radial-gradient(ellipse 90% 55% at 50% 0%, rgba(85,65,248,0.07) 0%, var(--bg) 65%)",
      }}
    >
      <div className="section-container">

        {/* ── Section label ── */}
        <FadeUp delay={0} className="text-center mb-14">
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.14em] uppercase border mb-5"
            style={{
              background:  "rgba(85,65,248,0.12)",
              borderColor: "rgba(123,108,246,0.3)",
              color:       "var(--accent)",
            }}
          >
            <Zap size={11} />
            Who We Are
          </span>

          <h2 className="font-heading font-bold text-3xl sm:text-4xl leading-tight tracking-tight text-white max-w-2xl mx-auto">
            Vision &amp; Mission of{" "}
            <GradientText from="#5541F8" to="#22C55E">Animeria</GradientText>
          </h2>

          <p
            className="text-base mt-4 max-w-xl mx-auto leading-relaxed"
            style={{ color: "var(--text-muted)" }}
          >
            Building a future where every learner can grow, every professional can thrive, and every business can succeed.
          </p>
        </FadeUp>

        {/* ── Two-part layout: Vision (left) | Mission (right) ── */}
        <div className="grid lg:grid-cols-[42%_1fr] gap-6 items-start">
          <VisionCard />
          <MissionPanel />
        </div>

        {/* ── Closing tagline ── */}
        <TaglineBar />

      </div>
    </section>
  );
}
