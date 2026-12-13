import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const chapters = [
  { id: "universe", code: "CH. 00", name: "UNIVERSE" },
  { id: "overview", code: "CH. 01", name: "PROLOGUE" },
  { id: "about", code: "CH. 02", name: "CRAFT & FLOW" },
  { id: "experience", code: "CH. 03", name: "TIMELINE" },
  { id: "skills", code: "CH. 04", name: "ARSENAL" },
  { id: "projects", code: "CH. 05", name: "SHOWREEL" },
  { id: "freelance", code: "CH. 06", name: "FREELANCE" },
  { id: "contact", code: "CH. 07", name: "FINALE" },
];

export default function CinematicOverlay() {
  const [activeChapter, setActiveChapter] = useState(chapters[0]);
  const [hasPointer, setHasPointer] = useState(false);

  const cursorX = useMotionValue(-400);
  const cursorY = useMotionValue(-400);
  const smoothX = useSpring(cursorX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(cursorY, { stiffness: 120, damping: 24, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    setHasPointer(fine);
    if (!fine) return;

    const handleMove = (e) => {
      cursorX.set(e.clientX - 240);
      cursorY.set(e.clientY - 240);
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [cursorX, cursorY]);

  useEffect(() => {
    const onScroll = () => {
      const pos = window.scrollY + window.innerHeight * 0.35;
      for (let i = chapters.length - 1; i >= 0; i--) {
        const el = document.getElementById(chapters[i].id);
        if (el && el.offsetTop <= pos) {
          setActiveChapter(chapters[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Subtle cinematic vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 62%, rgba(16, 16, 14, 0.16) 100%)",
        }}
      />

      {/* GPU-composited warm stage spotlight on pointer-fine desktops */}
      {hasPointer && (
        <motion.div
          aria-hidden="true"
          style={{
            x: smoothX,
            y: smoothY,
            background:
              "radial-gradient(circle, rgba(217, 93, 57, 0.08) 0%, rgba(43, 91, 80, 0.04) 40%, transparent 72%)",
          }}
          className="pointer-events-none fixed top-0 left-0 w-[480px] h-[480px] rounded-full z-[2] will-change-transform"
        />
      )}

      {/* Floating Cinematic Chapter Indicator (Ultra-wide only so it never overlaps wide content) */}
      <div
        aria-hidden="true"
        className="hidden 2xl:flex fixed bottom-5 left-5 z-30 items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--bg-surface)]/85 backdrop-blur-md border border-[var(--border-subtle)] shadow-sm pointer-events-none"
      >
        <span className="w-2 h-2 rounded-full bg-[var(--accent-primary)] animate-pulse" />
        <span className="font-mono-tech text-[10px] tracking-widest text-[var(--accent-primary)] font-bold">
          {activeChapter.code}
        </span>
        <span className="text-[10px] font-mono-tech tracking-widest text-[var(--text-muted)]">
          — {activeChapter.name}
        </span>
      </div>
    </>
  );
}
