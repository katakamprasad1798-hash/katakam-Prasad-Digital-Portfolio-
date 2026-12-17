import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CinematicIntro() {
  const [visible, setVisible] = useState(() => {
    if (typeof window !== "undefined") {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return false;
      }
    }
    return true;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setVisible(false), 1650);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] pointer-events-auto flex items-center justify-center overflow-hidden"
        >
          {/* Top & bottom parting shutters */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100%", transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] } }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#05070B]"
          />
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "100%", transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] } }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#05070B]"
          />

          {/* Center Title Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.35 } }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 text-center px-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="font-mono-tech text-[10px] sm:text-xs uppercase tracking-[0.35em] text-[#E5B869] mb-3"
            >
              Director&apos;s Cut · Portfolio Reel
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, letterSpacing: "0.22em" }}
              animate={{ opacity: 1, letterSpacing: "0.04em" }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-editorial italic text-4xl sm:text-6xl md:text-7xl text-[#F4F1EA] font-semibold"
            >
              Katakam Prasad
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-4 h-[1px] w-48 sm:w-64 bg-gradient-to-r from-transparent via-[#E5B869] to-transparent origin-center"
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.78 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-3 font-mono-tech text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#C5C1B7]"
            >
              UI/UX Figma · React.js · AI-Assisted Development
            </motion.p>
          </motion.div>

          {/* Instant Skip Button */}
          <button
            onClick={() => setVisible(false)}
            className="absolute bottom-6 right-6 z-20 font-mono-tech text-[11px] uppercase tracking-widest text-white/60 hover:text-white px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 transition-colors cursor-pointer"
          >
            Skip →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
