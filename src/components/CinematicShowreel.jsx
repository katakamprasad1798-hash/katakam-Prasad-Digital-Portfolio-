import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, ChevronLeft, ChevronRight, Film, ArrowUpRight } from "lucide-react";
import { projects } from "../data/resumeData";

export default function CinematicShowreel({ onSelectProject }) {
  const [reelIndex, setReelIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setReelIndex((prev) => (prev + 1) % projects.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [playing]);

  const active = projects[reelIndex];

  const goTo = (delta) => {
    setReelIndex((prev) => (prev + delta + projects.length) % projects.length);
  };

  return (
    <div className="mt-8 sm:mt-10 rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-[#111110] text-[#F5F2EB] shadow-2xl relative">
      {/* Widescreen Frame */}
      <div className="relative min-h-[340px] sm:min-h-0 sm:aspect-[16/9] lg:aspect-[21/9] overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <motion.img
              src={active.image}
              alt={`${active.title} — ${active.subtitle}`}
              initial={{ scale: 1 }}
              animate={{ scale: playing ? 1.06 : 1.02 }}
              transition={{ duration: 6.5, ease: "linear" }}
              className="w-full h-full object-cover will-change-transform"
            />
          </motion.div>
        </AnimatePresence>

        {/* Cinematic Letterbox Scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0C] via-[#0D0D0C]/45 to-black/35 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0C]/80 via-[#0D0D0C]/25 to-transparent pointer-events-none" />

        {/* Top Director HUD */}
        <div className="absolute top-3.5 left-4 right-4 sm:top-5 sm:left-6 sm:right-6 flex items-center justify-between gap-2 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 font-mono-tech text-[10px] sm:text-xs tracking-wider text-white">
            <Film className="w-3.5 h-3.5 text-[#E8724E]" />
            <span>REEL {active.number} / 0{projects.length}</span>
            <span className="hidden sm:inline text-white/50">·</span>
            <span className="hidden sm:inline text-white/80">{active.category}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause showreel" : "Play showreel"}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white flex items-center justify-center hover:border-[#E8724E] transition-colors cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => goTo(-1)}
              aria-label="Previous reel project"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white flex items-center justify-center hover:border-[#E8724E] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => goTo(1)}
              aria-label="Next reel project"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white flex items-center justify-center hover:border-[#E8724E] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Caption Overlay */}
        <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-7 sm:right-7 z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl"
            >
              <div className="font-mono-tech text-[10px] sm:text-xs uppercase tracking-widest text-[#E8724E] font-semibold">
                Featured Case Study · {active.technologies.slice(0, 4).join(" · ")}
              </div>
              <h3 className="mt-1 text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                {active.title}{" "}
                <span className="font-serif-editorial italic font-normal text-white/85">
                  — {active.subtitle}
                </span>
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-white/75 line-clamp-2 leading-relaxed">
                {active.summary}
              </p>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={() => onSelectProject(reelIndex)}
            className="self-start md:self-auto shrink-0 inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-full bg-[#E8724E] hover:bg-[#d95d39] text-white text-xs sm:text-sm font-semibold transition-colors shadow-lg cursor-pointer"
          >
            Inspect Case Study
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Interactive Reel Timeline Scrub Strip */}
      <div className="grid grid-cols-5 gap-1.5 sm:gap-2 p-2.5 sm:p-3 bg-[#161614] border-t border-white/10">
        {projects.map((proj, idx) => {
          const isCurrent = idx === reelIndex;
          return (
            <button
              key={proj.id}
              onClick={() => setReelIndex(idx)}
              className={`group text-left rounded-xl px-2.5 py-2 transition-colors cursor-pointer ${
                isCurrent ? "bg-white/10" : "hover:bg-white/5"
              }`}
            >
              <div className="h-[3px] w-full rounded-full bg-white/15 overflow-hidden mb-1.5">
                {isCurrent ? (
                  <motion.div
                    key={`${proj.id}-${playing}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: playing ? 1 : 0.45 }}
                    transition={{ duration: playing ? 5.2 : 0.3, ease: "linear" }}
                    className="h-full w-full bg-[#E8724E] origin-left"
                  />
                ) : (
                  <div
                    className={`h-full w-full ${
                      idx < reelIndex ? "bg-white/45" : "bg-transparent"
                    }`}
                  />
                )}
              </div>
              <div className="font-mono-tech text-[10px] text-white/60">
                {proj.number}
              </div>
              <div className="hidden sm:block text-xs font-semibold text-white truncate">
                {proj.title}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
