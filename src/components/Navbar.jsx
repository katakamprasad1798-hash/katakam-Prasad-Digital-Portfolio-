import { useState, useEffect } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X, ArrowUpRight, Box, Film } from "lucide-react";

const navLinks = [
  { id: "universe", label: "Universe" },
  { id: "overview", label: "Overview" },
  { id: "about", label: "Craft" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "freelance", label: "Freelance" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ darkMode, setDarkMode, spatialMode, setSpatialMode, onEnter3DWorld }) {
  const [activeSection, setActiveSection] = useState("universe");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
      const scrollPos = window.scrollY + 180;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(navLinks[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-[var(--accent-primary)] origin-left z-50"
      />

      <header
        className="fixed top-3 sm:top-4 left-0 right-0 z-40 transition-all duration-300 px-3 sm:px-6 lg:px-10 xl:px-14"
      >
        <div
          className={`mx-auto max-w-[1480px] rounded-full transition-all duration-300 px-3.5 sm:px-5 lg:px-6 py-2 sm:py-2.5 flex items-center justify-between gap-3 border ${
            scrolled
              ? "bg-[var(--bg-surface)]/90 backdrop-blur-xl border-[var(--border-subtle)] shadow-lg shadow-black/5"
              : "bg-[var(--bg-surface)]/70 backdrop-blur-md border-[var(--border-subtle)]"
          }`}
        >
          {/* Brand */}
          <button
            onClick={() => scrollTo("universe")}
            className="flex items-center gap-2 sm:gap-2.5 group cursor-pointer shrink-0"
          >
            <span className="w-8 h-8 rounded-full bg-[var(--text-primary)] text-[var(--bg-canvas)] flex items-center justify-center font-mono-tech text-xs font-semibold group-hover:bg-[var(--accent-primary)] transition-colors shrink-0">
              KP
            </span>
            <span className="font-semibold tracking-tight text-sm sm:text-base text-[var(--text-primary)] whitespace-nowrap">
              Katakam Prasad
            </span>
          </button>

          {/* Desktop Navigation (xl+ for 8 links with zero crowding) */}
          <nav className="hidden xl:flex items-center gap-0.5 relative">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`relative px-3 py-1.5 text-sm font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "text-[var(--bg-canvas)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[var(--text-primary)] rounded-full -z-10"
                    />
                  )}
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            {onEnter3DWorld && (
              <button
                onClick={onEnter3DWorld}
                aria-label="Enter Full-Screen 3D Portfolio"
                title="Enter Full-Screen 3D Portfolio"
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full border border-[var(--accent-primary)]/45 bg-[var(--accent-primary)]/12 text-[var(--accent-primary)] text-xs font-mono-tech font-semibold hover:bg-[var(--accent-primary)] hover:text-white transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <Film className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">3D Reel</span>
              </button>
            )}

            <button
              onClick={() => setSpatialMode((prev) => !prev)}
              aria-label="Toggle AR/VR spatial motion"
              title="Toggle AR/VR Spatial HUD"
              className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-full border text-xs font-mono-tech font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                spatialMode
                  ? "border-[var(--accent-primary)]/50 bg-[var(--accent-primary)]/12 text-[var(--accent-primary)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Box className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">AR/VR</span>
            </button>

            <button
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Toggle color theme"
              className="w-9 h-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                {darkMode ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="w-4 h-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="w-4 h-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              onClick={() => scrollTo("contact")}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--accent-primary)] text-white text-xs sm:text-sm font-semibold hover:brightness-110 transition-all cursor-pointer shadow-sm whitespace-nowrap shrink-0"
            >
              Let&apos;s Talk
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="xl:hidden w-9 h-9 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] cursor-pointer shrink-0"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="xl:hidden mt-2 mx-auto max-w-[1480px] rounded-3xl bg-[var(--bg-surface)]/95 backdrop-blur-xl border border-[var(--border-subtle)] p-4 shadow-xl"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      activeSection === link.id
                        ? "bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
              <button
                onClick={() => scrollTo("contact")}
                className="sm:hidden mt-3 w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[var(--accent-primary)] text-white text-sm font-semibold"
              >
                Let&apos;s Talk
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
