/**
 * Home.jsx — dark SaaS landing page.
 * Hero: Hyperspeed Three.js background + GSAP SplitText entrance animation.
 */
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import Hyperspeed from "../../components/ui/Hyperspeed";
import {
  ArrowRight, CheckCircle, BookOpen, Briefcase, Users,
  Award, Lightbulb, MessageSquare, Layers, Zap,
} from "lucide-react";
import SectionHeading from "../../components/common/SectionHeading";
import FAQAccordion   from "../../components/common/FAQAccordion";
import ProgrammeCard  from "../../components/common/ProgrammeCard";
import VisionMissionSection from "../../components/common/VisionMissionSection";
import { faqs }       from "../../data/faq";
import { programmes } from "../../data/programmes";

// Register SplitText once at module level
gsap.registerPlugin(SplitText);

/* ── Product UI Mockup ──────────────────────────────────────────────── */
function HeroMockup() {
  const cards = [
    { title: "Full Stack Web Dev", clr: "#5541F8" },
    { title: "Data Science",       clr: "#22C55E" },
    { title: "UI/UX Design",       clr: "#EC4899" },
  ];
  return (
    <div
      className="relative w-full max-w-3xl mx-auto rounded-[20px] overflow-hidden border select-none"
      style={{ background: "#0D0D1A", borderColor: "rgba(255,255,255,0.1)" }}
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ background: "#12121E", borderColor: "var(--border)" }}>
        <span className="w-3 h-3 rounded-full bg-red-400/70" />
        <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
        <span className="w-3 h-3 rounded-full bg-green-400/70" />
        <div className="flex-1 mx-4 h-5 rounded-full flex items-center px-3" style={{ background: "rgba(255,255,255,0.05)" }}>
          <span className="text-[10px]" style={{ color: "rgba(255,255,255,0.3)" }}>growmore.in/programmes</span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="h-5 w-44 rounded-md mb-2" style={{ background: "rgba(255,255,255,0.12)" }} />
            <div className="h-3 w-64 rounded"           style={{ background: "rgba(255,255,255,0.05)" }} />
          </div>
          <div className="h-9 w-28 rounded-lg" style={{ background: "var(--primary)" }} />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {cards.map((c) => (
            <div key={c.title} className="rounded-xl p-4" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-3" style={{ background: c.clr + "22" }}>
                <div className="w-4 h-4 rounded" style={{ background: c.clr + "88" }} />
              </div>
              <div className="h-3 w-20 rounded mb-1.5" style={{ background: "rgba(255,255,255,0.18)" }} />
              <div className="h-2.5 w-14 rounded"      style={{ background: c.clr + "55" }} />
              <div className="mt-3 h-7 w-full rounded-md" style={{ background: "rgba(255,255,255,0.05)" }} />
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-xl p-4 flex items-center gap-4" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)" }}>
          {["Programmes", "Categories", "Duration"].map((label) => (
            <div key={label} className="flex-1 text-center">
              <div className="h-5 w-10 rounded mx-auto mb-1" style={{ background: "var(--accent)" + "44" }} />
              <div className="h-2.5 w-16 rounded mx-auto"    style={{ background: "rgba(255,255,255,0.08)" }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Hero — Hyperspeed background + GSAP SplitText entrance ─────────── */
function HeroSection() {
  const badgeRef   = useRef(null);
  const headingRef = useRef(null);
  const subtextRef = useRef(null);
  const buttonsRef = useRef(null);
  const mockupRef  = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let splitHeading, splitSubtext, tl;

    function runAnimation() {
      splitHeading && splitHeading.revert();
      splitSubtext  && splitSubtext.revert();
      tl && tl.kill();

      splitHeading = SplitText.create(headingRef.current, { type: "chars,words" });
      splitSubtext  = SplitText.create(subtextRef.current,  { type: "words" });

      tl = gsap.timeline();

      tl.from(badgeRef.current, { y: 24, opacity: 0, duration: 0.5, ease: "back" });

      // Heading chars — mirrors demo's #chars button
      tl.from(splitHeading.chars, {
        x: 150, opacity: 0, duration: 0.7, ease: "power4", stagger: 0.03,
      }, "-=0.25");

      // Subtext words — mirrors demo's #words button
      tl.from(splitSubtext.words, {
        y: -60, opacity: 0, rotation: "random(-25, 25)", duration: 0.65, ease: "back", stagger: 0.08,
      }, "-=0.45");

      if (buttonsRef.current) {
        tl.from(Array.from(buttonsRef.current.children), {
          y: 18, opacity: 0, duration: 0.45, stagger: 0.1, ease: "power3",
        }, "-=0.35");
      }

      if (mockupRef.current) {
        tl.from(mockupRef.current, { y: 50, opacity: 0, duration: 0.9, ease: "power3" }, "-=0.4");
      }
    }

    runAnimation();
    window.addEventListener("resize", runAnimation);

    return () => {
      window.removeEventListener("resize", runAnimation);
      splitHeading && splitHeading.revert();
      splitSubtext  && splitSubtext.revert();
      tl && tl.kill();
    };
  }, []);

  return (
    <section
      className="pt-20 pb-24 text-center relative overflow-hidden"
      style={{ background: "#0A0916", minHeight: "90vh" }}
    >
      {/* ── Hyperspeed Three.js background ── */}
      <div className="absolute inset-0" style={{ zIndex: 0 }}>
        <Hyperspeed
          curve="winding"
          curvature={0.9}
          speed={0.9}
          boost={3}
          fov={90}
          boostFov={130}
          lanes={3}
          roadWidth={10}
          medianWidth={2}
          density={28}
          trailLength={1.1}
          lightSize={0.9}
          poles={16}
          dust={70}
          glow={0.75}
          reflections={0.45}
          roadOpacity={0.08}
          steer={0.3}
          tailColors={["#5541F8", "#7B6CF6", "#3D2FC9"]}
          headColors={["#7B6CF6", "#5541F8", "#2D1FA3"]}
          poleColors={["#7B6CF6"]}
          interactive={true}
          theme="dark"
        />
      </div>

      {/* ── Gradient overlay — keeps text readable ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background: [
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(14,6,45,0.55) 0%, transparent 65%)",
            "linear-gradient(to bottom, rgba(10,9,22,0.6) 0%, rgba(10,9,22,0.3) 45%, rgba(10,9,22,0.75) 100%)",
          ].join(", "),
        }}
      />

      {/* ── Page content ── */}
      <div className="section-container relative" style={{ zIndex: 2 }}>
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <span
            ref={badgeRef}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium border"
            style={{
              background:  "rgba(85,65,248,0.18)",
              borderColor: "rgba(123,108,246,0.35)",
              color:       "var(--accent)",
            }}
          >
            <Zap size={11} />
            Education &amp; Career Development Platform
          </span>
        </div>

        {/* H1 — SplitText splits this into chars */}
        <h1
          ref={headingRef}
          className="font-heading font-bold text-5xl sm:text-6xl leading-tight tracking-tight mb-5 max-w-3xl mx-auto text-white"
          style={{ perspective: "500px" }}
        >
          Build the Skills{" "}
          <span style={{ color: "var(--accent)" }}>Employers</span>{" "}
          Actually Want
        </h1>

        {/* Subtext — SplitText splits this into words */}
        <p
          ref={subtextRef}
          className="text-lg max-w-xl mx-auto mb-9"
          style={{ color: "var(--text-muted)" }}
        >
          Structured internship programmes, real project experience, and verifiable certificates.
        </p>

        {/* CTA */}
        <div ref={buttonsRef} className="flex flex-wrap gap-3 justify-center mb-16">
          <Link to="/programmes" className="btn-primary px-6 py-3 text-sm">
            Explore Programmes <ArrowRight size={15} />
          </Link>
          <Link to="/about" className="btn-secondary px-6 py-3 text-sm">
            Learn About Us
          </Link>
        </div>

        {/* Product mockup */}
        <div ref={mockupRef}>
          <HeroMockup />
        </div>
      </div>
    </section>
  );
}

/* ── Features (2-card top + 1 wide bottom) ──────────────────────────── */
function FeaturesSection() {
  return (
    <section className="section-padding" style={{ background: "var(--bg)" }}>
      <div className="section-container">
        <SectionHeading title="Everything you need to grow" subtitle="From structured learning to career support — one platform for the full journey." centered />
        <div className="grid sm:grid-cols-2 gap-5 mb-5">
          {[
            { icon: BookOpen,  title: "Structured Curriculum",  desc: "Every programme follows a week-by-week plan with clear objectives, guided exercises, and scheduled mentor sessions.", points: ["Defined weekly milestones","Mentor-reviewed assignments","Portfolio-ready project outcome"] },
            { icon: Briefcase, title: "Real Project Experience", desc: "You build something real — not toy exercises. Each programme ends with an industry-relevant project for your portfolio.", points: ["Hands-on project from day one","Code reviews and design feedback","Shareable project portfolio"] },
          ].map(({ icon: Icon, title, desc, points }) => (
            <div key={title} className="card flex flex-col gap-4">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "rgba(85,65,248,0.15)" }}>
                <Icon size={22} style={{ color: "var(--accent)" }} />
              </div>
              <h3 className="font-heading font-semibold text-white text-lg">{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{desc}</p>
              <ul className="flex flex-col gap-2 mt-auto">
                {points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                    <CheckCircle size={13} style={{ color: "var(--accent)", flexShrink: 0 }} /> {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="card" style={{ background: "linear-gradient(135deg, rgba(85,65,248,0.12), rgba(123,108,246,0.06))", borderColor: "rgba(123,108,246,0.25)" }}>
          <div className="grid sm:grid-cols-2 gap-8 items-center">
            <div>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: "rgba(85,65,248,0.2)" }}>
                <Layers size={22} style={{ color: "var(--accent)" }} />
              </div>
              <h3 className="font-heading font-semibold text-white text-xl mb-3">Complete Career Support System</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>Beyond technical training, Grow More supports your career readiness with resume guidance, mock interviews, and interview preparation.</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[[Award,"Verifiable Certificate"],[Users,"Mentor-Guided Sessions"],[MessageSquare,"Interview Preparation"],[Lightbulb,"Resume Guidance"]].map(([Icon, label]) => (
                <div key={label} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid var(--border)" }}>
                  <Icon size={16} style={{ color: "var(--accent)", flexShrink: 0 }} />
                  <span className="text-xs font-medium text-white">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Programmes Preview ─────────────────────────────────────────────── */
function ProgrammesSection() {
  return (
    <section className="section-padding" style={{ background: "var(--surface)" }}>
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <SectionHeading title="Internship Programmes" subtitle="Hands-on programmes across technology, design, marketing, and more." />
          <Link to="/programmes" className="btn-secondary shrink-0">View All <ArrowRight size={14} /></Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {programmes.slice(0, 3).map((p) => <ProgrammeCard key={p.id} programme={p} />)}
        </div>
      </div>
    </section>
  );
}

/* ── Learning Process ───────────────────────────────────────────────── */
function ProcessSection() {
  const steps = [
    { n: "01", title: "Apply",   desc: "Register and choose the programme that fits your interests and goals." },
    { n: "02", title: "Learn",   desc: "Attend structured sessions and work with your mentor week by week." },
    { n: "03", title: "Build",   desc: "Apply your skills on a real project that demonstrates your ability." },
    { n: "04", title: "Certify", desc: "Submit your project, receive feedback, and earn your certificate." },
  ];
  return (
    <section className="section-padding" style={{ background: "var(--bg)" }}>
      <div className="section-container">
        <SectionHeading title="How it works" subtitle="Four straightforward steps from application to certification." centered />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map(({ n, title, desc }) => (
            <div key={n} className="card">
              <span className="font-heading font-bold text-6xl block mb-4 leading-none select-none" style={{ color: "rgba(123,108,246,0.15)" }}>{n}</span>
              <h3 className="font-heading font-semibold text-white text-lg mb-2">{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── FAQ — two-column accordion ─────────────────────────────────────── */
function FAQSection() {
  const half = Math.ceil(faqs.length / 2);
  return (
    <section className="section-padding" style={{ background: "var(--surface)" }}>
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <SectionHeading title="Frequently asked questions" subtitle="Quick answers about our programmes and services." />
          <Link to="/faq" className="btn-secondary shrink-0">All FAQs <ArrowRight size={14} /></Link>
        </div>
        <div className="grid lg:grid-cols-2 gap-5">
          <FAQAccordion items={faqs.slice(0, half)} />
          <FAQAccordion items={faqs.slice(half)} />
        </div>
      </div>
    </section>
  );
}

/* ── Final CTA (gradient) ───────────────────────────────────────────── */
function CTASection() {
  return (
    <section className="py-24 text-center relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 50% 60% at 50% 100%, rgba(85,65,248,0.3) 0%, transparent 70%)" }} />
      <div className="section-container relative z-10">
        <h2 className="font-heading font-bold text-4xl sm:text-5xl text-white leading-tight mb-4 tracking-tight">
          Ready to <span style={{ color: "var(--accent)" }}>grow</span> your career?
        </h2>
        <p className="text-lg mb-9 max-w-lg mx-auto" style={{ color: "var(--text-muted)" }}>
          Register today and explore the programme that matches your goals.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link to="/register" className="btn-primary px-7 py-3">Get Started Free <ArrowRight size={15} /></Link>
          <Link to="/contact"  className="btn-secondary px-7 py-3">Talk to Us</Link>
        </div>
      </div>
    </section>
  );
}

/* ── Page ───────────────────────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <VisionMissionSection />
      <ProgrammesSection />
      <ProcessSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
