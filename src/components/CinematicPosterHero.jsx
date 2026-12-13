import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ChevronDown, ArrowUpRight, Layers, Cpu, Sparkles } from "lucide-react";

const leftPills = [
  { label: "UX/UI DEVELOPER", href: "#projects", delay: 0.25 },
  { label: "REACT DEVELOPER", href: "#skills", delay: 0.32 },
  { label: "FIGMA", href: "#about", delay: 0.39 },
  { label: "HYDERABAD // LIVE", href: "#contact", delay: 0.46, live: true },
];

const leftMetrics = [
  { value: "5+", label: "Years IT Exp." },
  { value: "5", label: "Core Systems" },
  { value: "14+", label: "AI Dev Tools" },
];

const stars = [
  "top-[14%] left-[22%]",
  "top-[16%] right-[24%]",
  "bottom-[18%] left-[18%]",
  "bottom-[16%] right-[16%]",
];

export default function CinematicPosterHero() {
  const stageRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 22, mass: 0.8 });
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 22, mass: 0.8 });

  const textX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);
  const textY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-5, 8]);

  const handleMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="universe"
      ref={stageRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-hidden bg-[#070505] text-[#F2EDE2] pt-20 sm:pt-24 pb-6 sm:pb-7 select-none"
    >
      {/* Deep Velvet Ruby-to-Obsidian Radial Spotlight + Warm Ember Key Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 84% 80% at 54% 48%, rgba(168, 18, 28, 0.92) 0%, rgba(102, 8, 16, 0.78) 38%, rgba(30, 5, 8, 0.94) 74%, #070405 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-75"
        style={{
          background:
            "radial-gradient(circle 480px at 26% 42%, rgba(242, 92, 58, 0.22) 0%, transparent 70%), radial-gradient(circle 460px at 78% 58%, rgba(217, 78, 43, 0.16) 0%, transparent 72%)",
        }}
      />

      {/* Subtle Film Grain Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.45) 0.75px, transparent 0.75px)",
          backgroundSize: "14px 14px",
        }}
      />

      {/* Left Vertical Architectural Coordinate Rail (Widescreen) */}
      <div
        aria-hidden="true"
        className="hidden 2xl:flex fixed-none absolute left-5 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-4 pointer-events-none opacity-65"
      >
        <span className="w-[1px] h-16 bg-gradient-to-b from-transparent to-[#E84D3D]" />
        <span
          className="font-mono-tech text-[10px] tracking-[0.28em] uppercase text-[#EAE2D6]"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          17.3850° N · HYDERABAD · IN
        </span>
        <span className="w-[1px] h-16 bg-gradient-to-t from-transparent to-[#E84D3D]" />
      </div>

      {/* Pinpoint Starlight Dots */}
      {stars.map((pos, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`hidden sm:block pointer-events-none absolute ${pos} w-1 h-1 rounded-full bg-[#F2EDE2]/75 shadow-[0_0_8px_rgba(242,237,226,0.9)]`}
        />
      ))}

      {/* Full-Width Split Stage: Responsive across Mobile, Tablet, and Desktop */}
      <div className="relative z-20 flex-1 flex items-center w-full max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 pt-2 sm:pt-4 pb-8 sm:pb-14 md:pb-16">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-6 lg:gap-8 items-center">
          {/* Left Column: Giant PRASAD + Telemetry + Quick Resume Metrics */}
          <motion.div
            style={{ x: textX, y: textY }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6 xl:col-span-5 text-center md:text-left will-change-transform relative z-30"
          >
            <div className="mb-3 sm:mb-4 inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full border border-[#F26E4B]/45 bg-[#1B0709]/70 backdrop-blur-md font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] text-[#FFF4EC] shadow-[0_0_24px_rgba(242,110,75,0.18)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B4A] animate-pulse shadow-[0_0_8px_#FF6B4A]" />
              SYS // PORTFOLIO.26
            </div>

            <div className="relative inline-block">
              <h2
                className="font-poster-display uppercase text-[22vw] sm:text-[15vw] md:text-[10.5vw] lg:text-[132px] xl:text-[166px] leading-[0.84] tracking-[0.025em] drop-shadow-[0_24px_42px_rgba(0,0,0,0.9)] bg-gradient-to-b from-[#FFFDF9] via-[#F7EFE4] to-[#E2CBB5] bg-clip-text text-transparent"
                style={{
                  WebkitTextStroke: "1px rgba(255, 240, 224, 0.22)",
                }}
              >
                PRASAD
              </h2>
              {/* Distressed Speckle Texture across Letters */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply"
                style={{
                  backgroundImage:
                    "radial-gradient(#1b0404 1px, transparent 1.2px), radial-gradient(#380808 0.8px, transparent 1px)",
                  backgroundSize: "11px 11px, 7px 7px",
                  backgroundPosition: "0 0, 4px 5px",
                }}
              />
            </div>

            <p className="mt-3 sm:mt-4 font-mono-tech text-[10px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#FFEAD8]/90">
              Katakam Prasad · UI/UX Designer &amp; React.js Developer
            </p>

            {/* Telemetry Pills under Name */}
            <div className="mt-4 sm:mt-5 flex flex-wrap justify-center md:justify-start gap-1.5 sm:gap-2">
              {leftPills.map((pill) => (
                <motion.a
                  key={pill.label}
                  href={pill.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: pill.delay, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scale: 1.04, borderColor: "rgba(255, 132, 92, 0.95)" }}
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border border-[#E85D3F]/40 bg-gradient-to-r from-[#26090B]/80 to-[#120506]/85 text-[#FFF3E9] font-mono-tech text-[9px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.15em] uppercase shadow-lg shadow-black/45 transition-colors cursor-pointer"
                >
                  {pill.live && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3AB399] animate-pulse shadow-[0_0_8px_#3AB399]" />
                  )}
                  {pill.label}
                </motion.a>
              ))}
            </div>

            {/* Compact Editorial Stats Strip */}
            <div className="mt-5 sm:mt-6 grid grid-cols-3 gap-2 sm:gap-2.5 max-w-md mx-auto md:mx-0">
              {leftMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl sm:rounded-2xl border border-[#F26E4B]/30 bg-gradient-to-b from-[#2A090C]/70 to-[#100405]/85 px-2 sm:px-3 py-2 sm:py-2.5 backdrop-blur-md shadow-lg shadow-black/40"
                >
                  <div className="text-base sm:text-xl font-extrabold text-[#FFB28C]">
                    {m.value}
                  </div>
                  <div className="font-mono-tech text-[8px] sm:text-[10px] uppercase tracking-wider text-[#F7ECE1]/75 leading-tight mt-0.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Center-Right Black Box Video Stage with Smooth Black-to-Red Gradient */}
          <div className="md:col-span-6 xl:col-span-4 flex items-center justify-center relative z-20 w-full">
            <motion.div
              style={{ x: portraitX, y: portraitY }}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[300px] sm:max-w-[330px] md:max-w-[310px] lg:max-w-[360px] xl:max-w-[400px] will-change-transform rounded-3xl sm:rounded-[2rem] p-[1.5px] bg-gradient-to-b from-[#FF7854]/80 via-[#A9141E]/65 to-[#1E0505]/95 shadow-[0_28px_80px_rgba(0,0,0,0.92),0_0_95px_rgba(215,42,42,0.45)]"
            >
              {/* Outer Ambient Red-Coral Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none -inset-4 sm:-inset-6 absolute rounded-[2.5rem] opacity-75 -z-10"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(224, 52, 46, 0.52) 0%, rgba(128, 12, 18, 0.28) 55%, transparent 78%)",
                }}
              />

              {/* Crisp Black Center Box (scales cleanly from 320px mobile to desktop) */}
              <div className="relative w-full aspect-[3/4] md:h-[420px] lg:h-[490px] xl:h-[520px] md:aspect-auto rounded-[calc(1.5rem-1.5px)] sm:rounded-[calc(2rem-1.5px)] bg-[#040404] overflow-hidden">
                <video
                  src="./images/video_9.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  aria-label="Katakam Prasad — UI/UX Designer and React.js Developer"
                  className="w-full h-full object-cover object-center select-none"
                  style={{
                    filter: "contrast(1.1) saturate(1.12) brightness(1.12)",
                  }}
                />

                {/* Smooth Black-to-Crimson Gradient Blend around Box Edges */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 82% at 50% 48%, transparent 56%, rgba(122, 12, 20, 0.45) 82%, rgba(176, 24, 34, 0.78) 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#070505] via-[#070505]/60 to-transparent"
                />

                {/* AR Corner Brackets inside Studio Frame */}
                <span className="ar-bracket ar-tl !opacity-70" />
                <span className="ar-bracket ar-tr !opacity-70" />
                <span className="ar-bracket ar-bl !opacity-70" />
                <span className="ar-bracket ar-br !opacity-70" />

                {/* Subtle Bottom Caption */}
                <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#EAE2D6]/85">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E84D3D] animate-pulse" />
                    PRASAD · STUDIO
                  </span>
                  <span className="text-[#EAE2D6]/55">HD REEL</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Telemetry & Studio Cards (grid row on Mobile/Tablet, stacked right column on XL+) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-12 xl:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:flex xl:flex-col gap-3 sm:gap-3.5 relative z-30"
          >
            {/* Card 1: Core Craft & Orbital Reticle */}
            <div className="rounded-2xl border border-[#F26E4B]/30 bg-gradient-to-br from-[#2B0A0D]/75 via-[#140506]/85 to-black/85 backdrop-blur-md p-4 shadow-xl hover:border-[#F26E4B]/60 transition-colors">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-widest text-[#FF8563]">
                  <Layers className="w-3.5 h-3.5" />
                  Design → Code
                </span>
                <span className="w-2 h-2 rounded-full bg-[#3AB399] shadow-[0_0_8px_#3AB399]" />
              </div>
              <div className="mt-2 text-sm font-bold text-[#FFF9F2]">
                Figma Wireframes to Reusable React UI
              </div>
              <p className="mt-1 text-xs text-[#F7ECE1]/75 leading-relaxed">
                Storefronts, customer portals, CRM &amp; operational dashboards with REST API integration.
              </p>
            </div>

            {/* Card 2: AI-Assisted Dev Stack */}
            <div className="rounded-2xl border border-[#F26E4B]/30 bg-gradient-to-br from-[#2B0A0D]/75 via-[#140506]/85 to-black/85 backdrop-blur-md p-4 shadow-xl hover:border-[#F26E4B]/60 transition-colors">
              <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-widest text-[#FF8563]">
                <Sparkles className="w-3.5 h-3.5" />
                AI-Assisted Workflow
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {["Cursor", "Windsurf", "Antigravity", "v0.dev", "Lovable.dev", "Bolt.new", "Builder.io", "Anima", "Copilot"].map((tool) => (
                  <span
                    key={tool}
                    className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[#FF7854]/10 border border-[#FF7854]/25 text-[#FFF2E8]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Card 3: Featured Reel & Direct Action */}
            <a
              href="#projects"
              className="sm:col-span-2 lg:col-span-1 group rounded-2xl border border-[#FF7854]/55 bg-gradient-to-br from-[#9E141E]/65 via-[#4A080C]/75 to-black/85 p-4 shadow-xl hover:border-[#FF9675] transition-colors flex items-center justify-between gap-3"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-widest text-[#FFE7D6]/85">
                  <Cpu className="w-3.5 h-3.5 text-[#FF8563]" />
                  Featured Showreel
                </div>
                <div className="mt-1 text-sm font-bold text-white">
                  Explore 5 Case Studies
                </div>
              </div>
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FF7854] to-[#D94E2B] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-lg shadow-[#D94E2B]/35">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Cinematic Vignette Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070505] via-[#070505]/65 to-transparent z-20"
      />

      {/* Bottom Scroll Cue */}
      <div className="relative z-30 flex justify-center px-4">
        <motion.a
          href="#overview"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-black/50 hover:border-[#E8724E] text-[#EAE2D6] font-mono-tech text-[10px] sm:text-xs tracking-[0.2em] uppercase transition-colors"
        >
          <span>Enter Portfolio</span>
          <ChevronDown className="w-3.5 h-3.5 text-[#E8724E]" />
        </motion.a>
      </div>
    </section>
  );
}
