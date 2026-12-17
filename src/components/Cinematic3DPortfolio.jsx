import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Film,
  Layers,
  Mail,
  MapPin,
  Menu,
  Moon,
  Pause,
  Phone,
  Play,
  Send,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import Cinematic3DCanvas from "./Cinematic3DCanvas";
import CinematicIntro from "./CinematicIntro";
import ProjectModal from "./ProjectModal";
import {
  profile,
  experiences,
  skillCategories,
  projects,
  freelanceProjects,
} from "../data/resumeData";
import { aiEcosystem } from "../data/aiEcosystemData";

const acts = [
  { id: "cinema-prologue", code: "ACT I", label: "Prologue" },
  { id: "cinema-timeline", code: "ACT II", label: "Timeline" },
  { id: "cinema-arsenal", code: "ACT III", label: "Arsenal" },
  { id: "cinema-showreel", code: "ACT IV", label: "Projects" },
  { id: "cinema-freelance", code: "ACT V", label: "Freelance" },
  { id: "cinema-finale", code: "ACT VI", label: "Contact" },
];

export default function Cinematic3DPortfolio({
  darkMode,
  setDarkMode,
  onSwitchToClassic,
}) {
  const scrollProgressRef = useRef(0);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeAct, setActiveAct] = useState(acts[0]);
  const [autoCruise, setAutoCruise] = useState(false);

  // Interactive states synchronized with 3D WebGL stage
  const [expIdx, setExpIdx] = useState(0);
  const [arsenalTab, setArsenalTab] = useState("ai");
  const [selectedSkillCat, setSelectedSkillCat] = useState("design");
  const [activeCoreIndex, setActiveCoreIndex] = useState(0);
  const [activeFreelanceIndex, setActiveFreelanceIndex] = useState(0);

  const [hovered3DProject, setHovered3DProject] = useState(null);
  const [modalState, setModalState] = useState(null); // { type: 'core' | 'freelance', index: number }
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState("idle");

  // Continuous scroll progress tracking for smooth 3D camera crane
  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      scrollProgressRef.current = progress;
      setScrollPercent(Math.round(progress * 100));

      const probe = window.scrollY + window.innerHeight * 0.45;
      for (let i = acts.length - 1; i >= 0; i--) {
        const el = document.getElementById(acts[i].id);
        if (el && el.offsetTop <= probe) {
          setActiveAct(acts[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-Play Cinema Reel
  useEffect(() => {
    if (!autoCruise || modalState !== null) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 2) {
        setAutoCruise(false);
        return;
      }
      window.scrollBy(0, dt * 115);
      rafId = requestAnimationFrame(step);
    };

    const stopOnUserInput = () => setAutoCruise(false);
    window.addEventListener("wheel", stopOnUserInput, { passive: true });
    window.addEventListener("touchstart", stopOnUserInput, { passive: true });
    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", stopOnUserInput);
      window.removeEventListener("touchstart", stopOnUserInput);
    };
  }, [autoCruise, modalState]);

  const scrollToAct = (id) => {
    setAutoCruise(false);
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSelectCoreProject = useCallback(
    (idx) => {
      setAutoCruise(false);
      if (idx === activeCoreIndex) {
        setModalState({ type: "core", index: idx });
      } else {
        setActiveCoreIndex(idx);
      }
    },
    [activeCoreIndex]
  );

  const handleSelectFreelanceProject = useCallback(
    (idx) => {
      setAutoCruise(false);
      if (idx === activeFreelanceIndex) {
        setModalState({ type: "freelance", index: idx });
      } else {
        setActiveFreelanceIndex(idx);
      }
    },
    [activeFreelanceIndex]
  );

  const handleModalNavigate = (delta) => {
    if (!modalState) return;
    if (modalState.type === "core") {
      const next = (modalState.index + delta + projects.length) % projects.length;
      setModalState({ type: "core", index: next });
      setActiveCoreIndex(next);
    } else {
      const next =
        (modalState.index + delta + freelanceProjects.length) % freelanceProjects.length;
      setModalState({ type: "freelance", index: next });
      setActiveFreelanceIndex(next);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    setFormStatus("sending");
    try {
      if (profile.googleSheetUrl) {
        await fetch(profile.googleSheetUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formState,
            source: "Cinematic 3D Portfolio",
            timestamp: new Date().toISOString(),
          }),
        });
      }
      setFormStatus("sent");
      setFormState({ name: "", email: "", message: "" });
    } catch {
      setFormStatus("sent");
    }
  };

  const activeExp = experiences[expIdx];
  const activeCore = projects[activeCoreIndex];
  const activeFreelance = freelanceProjects[activeFreelanceIndex];
  const selectableSkillCats = skillCategories.filter((c) => c.id !== "all");
  const activeSkillCat =
    selectableSkillCats.find((c) => c.id === selectedSkillCat) || selectableSkillCats[0];

  const modalProject =
    modalState?.type === "core"
      ? projects[modalState.index]
      : modalState?.type === "freelance"
      ? freelanceProjects[modalState.index]
      : null;

  const timecodeSec = Math.round((scrollPercent / 100) * 90);
  const timecodeFormatted = `00:${String(Math.floor(timecodeSec / 60)).padStart(2, "0")}:${String(
    timecodeSec % 60
  ).padStart(2, "0")}`;

  // Midnight Obsidian · Champagne Gold · Arctic Cyan Color Tokens
  const themeVars = darkMode
    ? {
        "--bg-canvas": "#05070b",
        "--bg-surface": "#0d121c",
        "--bg-elevated": "#151d2c",
        "--text-primary": "#f4f1ea",
        "--text-secondary": "#b7c2d4",
        "--text-muted": "#7c8aa3",
        "--border-subtle": "rgba(229, 184, 105, 0.16)",
        "--accent-primary": "#e5b869",
        "--accent-secondary": "#38bdf8",
      }
    : {
        "--bg-canvas": "#f6f3ec",
        "--bg-surface": "#ffffff",
        "--bg-elevated": "#ece7dc",
        "--text-primary": "#0c111b",
        "--text-secondary": "#3e4a5e",
        "--text-muted": "#6e798c",
        "--border-subtle": "rgba(12, 17, 27, 0.12)",
        "--accent-primary": "#b88635",
        "--accent-secondary": "#0e6b91",
      };

  const goldAccentText = darkMode
    ? "bg-gradient-to-r from-[#F6DDA4] via-[#E5B869] to-[#38BDF8] bg-clip-text text-transparent font-serif-editorial italic"
    : "bg-gradient-to-r from-[#996B1E] via-[#C6923A] to-[#0E6B91] bg-clip-text text-transparent font-serif-editorial italic";

  return (
    <div style={themeVars} className="relative min-h-screen text-[var(--text-primary)]">
      {/* Opening Shutters */}
      <CinematicIntro />

      {/* Full-Viewport Responsive 3D Stage */}
      <Cinematic3DCanvas
        darkMode={darkMode}
        scrollProgressRef={scrollProgressRef}
        activeCoreIndex={activeCoreIndex}
        activeFreelanceIndex={activeFreelanceIndex}
        onSelectCoreProject={handleSelectCoreProject}
        onSelectFreelanceProject={handleSelectFreelanceProject}
        onHoverProject={setHovered3DProject}
      />

      {/* Responsive Atmospheric Scrim (Bottom gradient on Mobile/Tablet, Left gradient on Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background: darkMode
            ? "linear-gradient(to top, rgba(5, 7, 11, 0.85) 0%, rgba(5, 7, 11, 0.25) 52%, transparent 100%)"
            : "linear-gradient(to top, rgba(246, 243, 236, 0.82) 0%, rgba(246, 243, 236, 0.18) 52%, transparent 100%)",
        }}
      />

      {/* Top Scroll Progress Rule */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-[#E5B869] via-[#F6DDA4] to-[#38BDF8] z-50 transition-[width] duration-75"
        style={{ width: `${scrollPercent}%` }}
      />

      {/* Responsive Header Bar (Mobile, Tablet & Desktop) */}
      <header className="fixed top-2.5 sm:top-4 left-0 right-0 z-40 px-3 sm:px-6 lg:px-10 pointer-events-none">
        <div className="pointer-events-auto mx-auto max-w-[1440px] rounded-full bg-[var(--bg-surface)]/82 backdrop-blur-xl border border-[var(--border-subtle)] px-3 sm:px-5 py-2 flex items-center justify-between gap-2 sm:gap-3 shadow-xl shadow-black/20">
          <button
            onClick={() => scrollToAct("cinema-prologue")}
            className="flex items-center gap-2 sm:gap-2.5 cursor-pointer group shrink-0"
          >
            <span className="w-8 h-8 rounded-full bg-[var(--accent-primary)] text-[#05070B] flex items-center justify-center font-mono-tech text-xs font-extrabold group-hover:scale-105 transition-transform">
              {profile.shortName}
            </span>
            <div className="text-left">
              <div className="font-semibold text-xs sm:text-sm text-[var(--text-primary)] leading-tight">
                {profile.name}
              </div>
              <div className="inline-flex items-center gap-1.5 font-mono-tech text-[9px] uppercase tracking-widest text-[var(--accent-primary)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-secondary)] animate-pulse" />
                {activeAct.code} · {timecodeFormatted}
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {acts.map((act) => {
              const active = activeAct.id === act.id;
              return (
                <button
                  key={act.id}
                  onClick={() => scrollToAct(act.id)}
                  className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "text-[#05070B] font-bold"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="luxCinemaNavPill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[var(--accent-primary)] -z-10"
                    />
                  )}
                  {act.label}
                </button>
              );
            })}
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => setAutoCruise((prev) => !prev)}
              aria-label={autoCruise ? "Pause auto reel" : "Play auto reel"}
              className={`inline-flex items-center gap-1.5 h-8 sm:h-9 px-2.5 sm:px-3 rounded-full border text-[11px] font-mono-tech font-semibold transition-all cursor-pointer ${
                autoCruise
                  ? "bg-[var(--accent-primary)] border-transparent text-[#05070B] shadow-md"
                  : "bg-[var(--bg-elevated)]/80 border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              }`}
            >
              {autoCruise ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{autoCruise ? "Pause" : "Auto Reel"}</span>
            </button>

            <button
              onClick={onSwitchToClassic}
              title="Classic 2D Layout"
              aria-label="Switch to Classic 2D Layout"
              className="inline-flex items-center gap-1.5 h-8 sm:h-9 px-2.5 sm:px-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 hover:border-[var(--accent-primary)] text-[var(--text-primary)] text-[11px] font-mono-tech font-semibold transition-colors cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              <span className="hidden md:inline">Classic</span>
            </button>

            <button
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Toggle color theme"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/80 flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => scrollToAct("cinema-finale")}
              className="hidden sm:inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[var(--accent-primary)] text-[#05070B] text-xs font-bold hover:brightness-110 transition-all cursor-pointer"
            >
              Hire Me
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-8 h-8 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Tablet & Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="pointer-events-auto lg:hidden mt-2 mx-auto max-w-[1440px] rounded-2xl bg-[var(--bg-surface)]/95 backdrop-blur-xl border border-[var(--border-subtle)] p-3 shadow-2xl grid grid-cols-2 sm:grid-cols-3 gap-1.5"
            >
              {acts.map((act) => (
                <button
                  key={act.id}
                  onClick={() => scrollToAct(act.id)}
                  className={`px-3 py-2.5 rounded-xl text-left text-xs font-medium cursor-pointer ${
                    activeAct.id === act.id
                      ? "bg-[var(--accent-primary)] text-[#05070B] font-bold"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
                  }`}
                >
                  <span className="font-mono-tech text-[10px] opacity-75 mr-1.5">{act.code}</span>
                  {act.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Desktop Bottom-Right Hover / Telemetry Pill */}
      <div className="pointer-events-none fixed bottom-4 right-6 z-30 hidden lg:flex items-center gap-2.5 px-4 py-2 rounded-full bg-[var(--bg-surface)]/82 backdrop-blur-xl border border-[var(--border-subtle)] shadow-xl">
        <Film className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
        {hovered3DProject ? (
          <span className="font-mono-tech text-[11px] font-bold text-[var(--accent-primary)]">
            {hovered3DProject.number} · {hovered3DProject.title} — CLICK TO INSPECT
          </span>
        ) : (
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--text-secondary)]">
            {activeAct.code} // {activeAct.label} · {scrollPercent}%
          </span>
        )}
      </div>

      {/* Responsive Chapters:
          - Mobile/Tablet: top ~40dvh open for 3D scene, crisp card anchored cleanly below
          - Desktop (lg+): crisp card on left ~45%, entire right 55% open for 3D scene */}
      <main className="relative z-10 pointer-events-none max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-10">
        {/* ACT I: PROLOGUE */}
        <section
          id="cinema-prologue"
          className="min-h-[100dvh] pt-[40dvh] sm:pt-[38dvh] lg:pt-24 pb-6 sm:pb-10 flex items-end lg:items-center"
        >
          <div className="pointer-events-auto w-full lg:w-[46%] xl:w-[44%] lg:max-w-[540px] rounded-3xl bg-[var(--bg-surface)]/82 backdrop-blur-2xl border border-[var(--border-subtle)] p-5 sm:p-7 lg:p-8 shadow-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-primary)]/12 border border-[var(--accent-primary)]/30 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--accent-primary)] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-secondary)] animate-pulse" />
              Director&apos;s Cut · 3D Portfolio
            </div>

            <div className="mt-3 font-poster-display uppercase text-4xl sm:text-6xl lg:text-7xl tracking-[0.03em] text-[var(--text-primary)] leading-[0.88]">
              PRASAD
            </div>

            <h1 className="mt-1.5 text-xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.15]">
              Designing <span className={goldAccentText}>human flows.</span>{" "}
              Directing React 3D.
            </h1>

            <p className="mt-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              UI/UX Designer (Figma) &amp; React.js Developer with{" "}
              <strong className="text-[var(--text-primary)]">5+ years</strong> building responsive web platforms &amp; AI-assisted products.
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {profile.metrics.slice(0, 3).map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl bg-[var(--bg-elevated)]/75 border border-[var(--border-subtle)] px-2.5 py-2 sm:px-3 sm:py-2.5"
                >
                  <div className="text-base sm:text-xl font-extrabold text-[var(--accent-primary)]">
                    {m.value}
                  </div>
                  <div className="font-mono-tech text-[8px] sm:text-[9px] uppercase tracking-wider text-[var(--text-muted)] truncate">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => setAutoCruise(true)}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-[var(--accent-primary)] text-[#05070B] text-xs sm:text-sm font-bold hover:brightness-110 transition-all cursor-pointer shadow-lg"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Play 3D Reel
              </button>
              <button
                onClick={() => scrollToAct("cinema-showreel")}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                Projects
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* ACT II: TIMELINE (Clean Tabbed Experience Switcher) */}
        <section
          id="cinema-timeline"
          className="min-h-[100dvh] pt-[40dvh] sm:pt-[38dvh] lg:pt-24 pb-6 sm:pb-10 flex items-end lg:items-center"
        >
          <div className="pointer-events-auto w-full lg:w-[46%] xl:w-[44%] lg:max-w-[540px] rounded-3xl bg-[var(--bg-surface)]/84 backdrop-blur-2xl border border-[var(--border-subtle)] p-5 sm:p-7 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] sm:text-xs uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
                <Briefcase className="w-3.5 h-3.5" />
                ACT II / Experience
              </span>

              <div className="inline-flex p-0.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                {experiences.map((exp, i) => (
                  <button
                    key={exp.id}
                    onClick={() => setExpIdx(i)}
                    className={`px-2.5 py-1 rounded-full font-mono-tech text-[10px] cursor-pointer transition-colors ${
                      expIdx === i
                        ? "bg-[var(--accent-primary)] text-[#05070B] font-bold"
                        : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {i === 0 ? "2023–25" : "2020–22"}
                  </button>
                ))}
              </div>
            </div>

            <h2 className="mt-3 text-lg sm:text-2xl font-extrabold text-[var(--text-primary)]">
              {activeExp.company}
            </h2>
            <div className="mt-1 flex flex-wrap items-center gap-2 font-mono-tech text-[11px] text-[var(--accent-secondary)] font-semibold">
              <span>{activeExp.role}</span>
              <span>·</span>
              <span>{activeExp.duration}</span>
            </div>
            <p className="mt-1 font-serif-editorial italic text-xs sm:text-sm text-[var(--text-secondary)]">
              {activeExp.focus}
            </p>

            <ul className="mt-3.5 space-y-1.5 max-h-[175px] sm:max-h-[210px] overflow-y-auto pr-1">
              {activeExp.highlights.slice(0, 4).map((h, i) => (
                <li
                  key={i}
                  className="flex gap-2 text-xs text-[var(--text-secondary)] leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] mt-1.5 shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
              {activeExp.tags.slice(0, 5).map((tag) => (
                <span
                  key={tag}
                  className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ACT III: ARSENAL (Tabbed Core Stack & 14 AI Tools with Icons) */}
        <section
          id="cinema-arsenal"
          className="min-h-[100dvh] pt-[40dvh] sm:pt-[38dvh] lg:pt-24 pb-6 sm:pb-10 flex items-end lg:items-center"
        >
          <div className="pointer-events-auto w-full lg:w-[48%] xl:w-[46%] lg:max-w-[560px] rounded-3xl bg-[var(--bg-surface)]/85 backdrop-blur-2xl border border-[var(--border-subtle)] p-5 sm:p-7 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] sm:text-xs uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                ACT III / Stack &amp; AI
              </span>

              <div className="inline-flex p-0.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                <button
                  onClick={() => setArsenalTab("ai")}
                  className={`px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-mono-tech cursor-pointer transition-colors ${
                    arsenalTab === "ai"
                      ? "bg-[var(--accent-primary)] text-[#05070B] font-bold"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  14 AI Tools
                </button>
                <button
                  onClick={() => setArsenalTab("core")}
                  className={`px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-mono-tech cursor-pointer transition-colors ${
                    arsenalTab === "core"
                      ? "bg-[var(--accent-primary)] text-[#05070B] font-bold"
                      : "text-[var(--text-secondary)]"
                  }`}
                >
                  Core Skills
                </button>
              </div>
            </div>

            {arsenalTab === "ai" ? (
              <div className="mt-3.5 max-h-[240px] sm:max-h-[300px] overflow-y-auto pr-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {aiEcosystem.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <div
                      key={tool.name}
                      className="rounded-xl bg-[var(--bg-elevated)]/75 border border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/50 p-2.5 transition-colors flex items-center gap-2.5"
                    >
                      <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#05070B] border border-white/10 flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" style={{ color: tool.color }} />
                      </span>
                      <div className="min-w-0">
                        <div className="font-bold text-xs text-[var(--text-primary)] truncate">
                          {tool.name}
                        </div>
                        <div className="text-[10px] sm:text-[11px] text-[var(--text-secondary)] truncate">
                          {tool.role}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-3.5">
                <div className="flex flex-wrap gap-1.5">
                  {selectableSkillCats.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedSkillCat(cat.id)}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer border transition-colors ${
                        selectedSkillCat === cat.id
                          ? "bg-[var(--accent-secondary)] text-[#05070B] border-transparent font-bold"
                          : "bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
                <p className="mt-2.5 text-xs text-[var(--text-secondary)]">{activeSkillCat.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {activeSkillCat.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono-tech text-[10px] sm:text-[11px] px-2.5 py-1 rounded-lg bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* ACT IV: CORE PROJECTS (Interactive 3D Curved Cinema Stage) */}
        <section
          id="cinema-showreel"
          className="min-h-[100dvh] pt-[40dvh] sm:pt-[38dvh] lg:pt-24 pb-6 sm:pb-10 flex items-end lg:items-center"
        >
          <div className="pointer-events-auto w-full lg:w-[46%] xl:w-[44%] lg:max-w-[540px] rounded-3xl bg-[var(--bg-surface)]/84 backdrop-blur-2xl border border-[var(--border-subtle)] p-5 sm:p-7 shadow-2xl">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] sm:text-xs uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
                <Film className="w-3.5 h-3.5" />
                ACT IV / Case Studies ({activeCoreIndex + 1}/{projects.length})
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() =>
                    setActiveCoreIndex((p) => (p - 1 + projects.length) % projects.length)
                  }
                  aria-label="Previous project"
                  className="w-8 h-8 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveCoreIndex((p) => (p + 1) % projects.length)}
                  aria-label="Next project"
                  className="w-8 h-8 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span className="font-mono-tech text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--accent-primary)] text-[#05070B]">
                {activeCore.number}
              </span>
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {activeCore.category}
              </span>
            </div>

            <h2 className="mt-2 text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
              {activeCore.title}{" "}
              <span className="font-serif-editorial italic font-normal text-sm sm:text-base text-[var(--text-secondary)]">
                — {activeCore.subtitle}
              </span>
            </h2>

            <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
              {activeCore.summary}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {activeCore.technologies.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-4 pt-3.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-1">
                {projects.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => setActiveCoreIndex(idx)}
                    className={`px-2 py-1 rounded-full font-mono-tech text-[10px] cursor-pointer transition-colors ${
                      idx === activeCoreIndex
                        ? "bg-[var(--accent-primary)] text-[#05070B] font-bold"
                        : "bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {p.number}
                  </button>
                ))}
              </div>

              <button
                onClick={() => {
                  setAutoCruise(false);
                  setModalState({ type: "core", index: activeCoreIndex });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--accent-primary)] text-[#05070B] text-xs font-bold hover:brightness-110 cursor-pointer"
              >
                Inspect Case Study
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* ACT V: FREELANCE BUILDS (Interactive 4-Screen 3D Cinema Stage) */}
        <section
          id="cinema-freelance"
          className="min-h-[100dvh] pt-[40dvh] sm:pt-[38dvh] lg:pt-24 pb-6 sm:pb-10 flex items-end lg:items-center"
        >
          <div className="pointer-events-auto w-full lg:w-[46%] xl:w-[44%] lg:max-w-[540px] rounded-3xl bg-[var(--bg-surface)]/84 backdrop-blur-2xl border border-[var(--border-subtle)] p-5 sm:p-7 shadow-2xl">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] sm:text-xs uppercase tracking-widest text-[var(--accent-secondary)] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                ACT V / Freelance ({activeFreelanceIndex + 1}/{freelanceProjects.length})
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() =>
                    setActiveFreelanceIndex(
                      (p) => (p - 1 + freelanceProjects.length) % freelanceProjects.length
                    )
                  }
                  aria-label="Previous freelance build"
                  className="w-8 h-8 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-secondary)] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    setActiveFreelanceIndex((p) => (p + 1) % freelanceProjects.length)
                  }
                  aria-label="Next freelance build"
                  className="w-8 h-8 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-secondary)] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <span className="font-mono-tech text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--accent-secondary)] text-[#05070B]">
                {activeFreelance.number}
              </span>
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Vibe Coded · {activeFreelance.category}
              </span>
            </div>

            <h2 className="mt-2 text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
              {activeFreelance.title}
            </h2>
            <div className="font-serif-editorial italic text-xs sm:text-sm text-[var(--text-secondary)]">
              {activeFreelance.subtitle}
            </div>
            <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
              {activeFreelance.summary}
            </p>

            <div className="mt-4 pt-3.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-1">
                {freelanceProjects.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => setActiveFreelanceIndex(idx)}
                    className={`px-2 py-1 rounded-full font-mono-tech text-[10px] cursor-pointer transition-colors ${
                      idx === activeFreelanceIndex
                        ? "bg-[var(--accent-secondary)] text-[#05070B] font-bold"
                        : "bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {p.number}
                  </button>
                ))}
              </div>

              <button
                onClick={() => {
                  setAutoCruise(false);
                  setModalState({ type: "freelance", index: activeFreelanceIndex });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--accent-secondary)] text-[#05070B] text-xs font-bold hover:brightness-110 cursor-pointer"
              >
                Inspect Build
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* ACT VI: FINALE & CONTACT */}
        <section
          id="cinema-finale"
          className="min-h-[100dvh] pt-[36dvh] sm:pt-[34dvh] lg:pt-24 pb-8 sm:pb-12 flex items-end lg:items-center"
        >
          <div className="pointer-events-auto w-full lg:w-[46%] xl:w-[44%] lg:max-w-[540px] rounded-3xl bg-[var(--bg-surface)]/86 backdrop-blur-2xl border border-[var(--border-subtle)] p-5 sm:p-7 shadow-2xl">
            <div className="font-mono-tech text-[10px] sm:text-xs uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
              ACT VI / Finale &amp; Contact
            </div>
            <h2 className="mt-1.5 text-xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
              Let&apos;s build your next{" "}
              <span className={goldAccentText}>flagship product.</span>
            </h2>

            <div className="mt-3 flex flex-wrap gap-2">
              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[11px] sm:text-xs text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                ) : (
                  <Mail className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                )}
                <span className="truncate max-w-[200px]">
                  {copiedEmail ? "Email Copied!" : profile.email}
                </span>
                {!copiedEmail && <Copy className="w-3 h-3 opacity-60" />}
              </button>

              <a
                href={`tel:${profile.phone}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[11px] sm:text-xs text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                <Phone className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                {profile.phone}
              </a>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[11px] sm:text-xs text-[var(--text-secondary)]">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                Hyderabad, IN
              </span>
            </div>

            {formStatus === "sent" ? (
              <div className="mt-4 rounded-2xl bg-[var(--accent-secondary)]/15 border border-[var(--accent-secondary)]/35 p-4 text-xs sm:text-sm text-[var(--text-primary)]">
                Thank you! Your inquiry has been received. I&apos;ll reply shortly.
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="mt-4 space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-elevated)]/80 border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your email"
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-elevated)]/80 border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)]"
                  />
                </div>
                <textarea
                  rows={2}
                  required
                  placeholder="Tell me about your UI/UX or React.js project..."
                  value={formState.message}
                  onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-elevated)]/80 border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] resize-none"
                />
                <button
                  type="submit"
                  disabled={formStatus === "sending"}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent-primary)] text-[#05070B] text-xs sm:text-sm font-bold hover:brightness-110 transition-all cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-3.5 h-3.5" />
                  {formStatus === "sending" ? "Sending..." : "Send Inquiry"}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* Case Study Modal */}
      <AnimatePresence>
        {modalProject && (
          <ProjectModal
            project={modalProject}
            onClose={() => setModalState(null)}
            onNavigate={handleModalNavigate}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
