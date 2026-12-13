import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import {
  ArrowDownRight,
  Copy,
  Check,
  MapPin,
  Sparkles,
  Figma,
  Code2,
} from "lucide-react";
import { profile } from "../data/resumeData";

const marqueeItems = [
  "Figma UI/UX Design",
  "User Flows & Wireframes",
  "React.js & Hooks",
  "Component Architecture",
  "Tailwind CSS & Bootstrap",
  "REST API & JSON",
  "Responsive Interfaces",
  "Adobe Photoshop",
  "Filmora Video Editing",
  "AI-Assisted Development",
];

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const { scrollY } = useScroll();
  const photoParallaxY = useTransform(scrollY, [0, 600], [0, 26]);
  const photoScale = useTransform(scrollY, [0, 600], [1.03, 1.1]);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 22, mass: 0.8 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 22, mass: 0.8 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.09, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="overview"
      className="relative pt-24 sm:pt-32 lg:pt-36 pb-10 sm:pb-12 overflow-hidden"
    >
      {/* Subtle animated ambient radial glow (pure gradient, zero blur pass) */}
      <motion.div
        animate={{
          scale: [1, 1.07, 1],
          opacity: [0.35, 0.5, 0.35],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(circle, rgba(217, 93, 57, 0.16) 0%, rgba(217, 93, 57, 0) 70%)",
        }}
        className="pointer-events-none absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full"
      />
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        style={{
          background:
            "radial-gradient(circle, rgba(43, 91, 80, 0.15) 0%, rgba(43, 91, 80, 0) 70%)",
        }}
        className="pointer-events-none absolute top-40 -left-24 w-[440px] h-[440px] rounded-full"
      />

      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left editorial content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 backdrop-blur-sm mb-6"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2B5B50] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2B5B50]" />
              </span>
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                5+ Years IT Experience · Hyderabad, India
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[var(--text-primary)]"
            >
              Designing{" "}
              <span className="text-editorial-accent text-[1.06em]">
                human flows.
              </span>
              <br />
              Engineering{" "}
              <span className="relative inline-block">
                React interfaces.
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 -bottom-1 w-full h-[3px] bg-[var(--accent-primary)]/50 origin-left rounded-full"
                />
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-5 font-mono-tech text-xs sm:text-sm text-[var(--accent-secondary)] font-medium tracking-wide"
            >
              UI/UX DESIGNER (FIGMA) &nbsp;|&nbsp; REACT.JS FRONT-END DEVELOPER &nbsp;|&nbsp; AI-ASSISTED DEVELOPMENT
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="mt-5 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl"
            >
              I&apos;m <strong className="text-[var(--text-primary)] font-semibold">{profile.name}</strong> — bridging Figma user experience architecture with reusable React.js components, REST API integrations, and AI-assisted development workflows for e-commerce storefronts, customer portals, and business dashboards.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[var(--text-primary)] text-[var(--bg-canvas)] text-sm font-semibold hover:bg-[var(--accent-primary)] hover:text-white transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                Explore 5 Case Studies
                <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <button
                onClick={copyEmail}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs sm:text-sm font-medium hover:border-[var(--accent-primary)] transition-all cursor-pointer max-w-full"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#2B5B50] shrink-0" />
                    <span className="truncate">Copied: {profile.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
                    <span className="truncate">{profile.email}</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              variants={itemVariants}
              className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4"
            >
              {profile.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 backdrop-blur-sm p-3.5 hover:border-[var(--accent-primary)]/40 transition-colors"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                    {m.value}
                  </div>
                  <div className="text-xs font-semibold text-[var(--text-primary)] mt-0.5">
                    {m.label}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                    {m.note}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right interactive 3D photo composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative max-w-xl mx-auto w-full lg:max-w-none mt-4 lg:mt-0"
            style={{ perspective: 1000 }}
          >
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl shadow-black/10 p-2 sm:p-2.5"
            >
              {/* AR Corner Brackets & Scan Beam */}
              <span className="ar-bracket ar-tl" />
              <span className="ar-bracket ar-tr" />
              <span className="ar-bracket ar-bl" />
              <span className="ar-bracket ar-br" />
              <div className="ar-scanline pointer-events-none" />

              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <motion.img
                  style={{ y: photoParallaxY, scale: photoScale }}
                  src={profile.images.heroWorkspace}
                  alt="Katakam Prasad UI/UX Figma and React development studio workspace"
                  className="w-full h-full object-cover will-change-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-white">
                  <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium backdrop-blur-md bg-black/40 px-2.5 sm:px-3 py-1.5 rounded-full border border-white/15">
                    <MapPin className="w-3.5 h-3.5 text-[#E8724E] shrink-0" />
                    <span>{profile.location}</span>
                  </div>
                  <div className="font-mono-tech text-[10px] sm:text-[11px] backdrop-blur-md bg-black/40 px-2.5 py-1 rounded-full border border-white/15">
                    FIGMA → REACT
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Mobile compact portrait card (below photo on small screens) */}
            <div className="sm:hidden mt-3 flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 p-3 shadow-md">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={profile.images.studioDesigner}
                  alt="Katakam Prasad portrait in design studio"
                  className="w-12 h-12 rounded-xl object-cover object-top border border-[var(--border-subtle)] shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1 truncate">
                    Katakam Prasad
                    <Sparkles className="w-3 h-3 text-[var(--accent-primary)] shrink-0" />
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)] truncate">
                    UI/UX &amp; React Engineer
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="inline-flex items-center gap-1 text-[10px] font-mono-tech px-2 py-1 rounded-lg bg-[var(--bg-elevated)] text-[var(--text-primary)]">
                  <Figma className="w-2.5 h-2.5 text-[var(--accent-primary)]" /> Figma
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono-tech px-2 py-1 rounded-lg bg-[var(--bg-elevated)] text-[var(--text-primary)]">
                  <Code2 className="w-2.5 h-2.5 text-[var(--accent-secondary)]" /> React
                </span>
              </div>
            </div>

            {/* Tablet & Desktop floating portrait cutout card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transform: "translateZ(36px)" }}
              className="hidden sm:flex items-center gap-3 absolute -bottom-5 left-3 lg:-left-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-xl p-2.5 pr-4 shadow-xl"
            >
              <img
                src={profile.images.studioDesigner}
                alt="Katakam Prasad portrait in design studio"
                className="w-14 h-14 rounded-xl object-cover object-top border border-[var(--border-subtle)]"
              />
              <div>
                <div className="text-xs font-bold text-[var(--text-primary)] flex items-center gap-1">
                  Katakam Prasad
                  <Sparkles className="w-3 h-3 text-[var(--accent-primary)]" />
                </div>
                <div className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                  UI/UX &amp; React Engineer
                </div>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono-tech px-1.5 py-0.5 rounded bg-[var(--bg-elevated)] text-[var(--text-primary)]">
                    <Figma className="w-2.5 h-2.5 text-[var(--accent-primary)]" /> Figma
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono-tech px-1.5 py-0.5 rounded bg-[var(--bg-elevated)] text-[var(--text-primary)]">
                    <Code2 className="w-2.5 h-2.5 text-[var(--accent-secondary)]" /> React
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Floating top-right craft badge (safe inset on tablet) */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
              className="hidden sm:block absolute -top-4 right-3 lg:-right-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-xl px-3.5 py-2 shadow-lg"
            >
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                AI-Assisted Stack
              </div>
              <div className="text-xs font-semibold text-[var(--text-primary)] mt-0.5">
                Antigravity · Claude · Windsurf
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Kinetic Marquee Strip */}
      <div className="mt-20 border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 backdrop-blur-sm py-3.5 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-8 whitespace-nowrap">
              <span className="font-mono-tech text-xs sm:text-sm uppercase tracking-widest text-[var(--text-secondary)] font-medium">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
