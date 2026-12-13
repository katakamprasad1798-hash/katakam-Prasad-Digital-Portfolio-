import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { X, ArrowLeft, ArrowRight, Figma, Code2, CheckCircle2 } from "lucide-react";

export default function ProjectModal({ project, onClose, onNavigate }) {
  const [tab, setTab] = useState("all");

  useEffect(() => {
    setTab("all");
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onNavigate(-1);
      else if (e.key === "ArrowRight") onNavigate(1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project || typeof document === "undefined") return null;

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-6 md:p-8 overflow-y-auto"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 24 }}
        transition={{ type: "spring", stiffness: 280, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl rounded-t-3xl sm:rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-2xl overflow-hidden sm:my-auto max-h-[92dvh] flex flex-col"
      >
        {/* Header Image */}
        <div className="relative h-48 sm:h-64 md:h-72 shrink-0 overflow-hidden bg-[var(--bg-elevated)]">
          <img
            src={project.image}
            alt={`${project.title} — ${project.subtitle}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121210]/95 via-black/45 to-black/25" />

          {/* AR Corner Brackets */}
          <span className="ar-bracket ar-tl !opacity-65" />
          <span className="ar-bracket ar-bl !opacity-65" />

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-20 w-10 h-10 rounded-full bg-black/65 backdrop-blur-md text-white flex items-center justify-center hover:bg-[var(--accent-primary)] transition-colors cursor-pointer border border-white/25 shadow-lg"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-8 sm:right-8 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-mono-tech text-[11px] sm:text-xs px-3 py-0.5 rounded-full bg-[var(--accent-primary)] text-white font-semibold shadow-sm">
                Case Study {project.number}
              </span>
              <span className="font-mono-tech text-[11px] sm:text-xs px-3 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20">
                {project.category}
              </span>
            </div>
            <h3 className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-snug">
              {project.title}{" "}
              <span className="font-serif-editorial italic font-normal text-white/90">
                — {project.subtitle}
              </span>
            </h3>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 sm:p-7 lg:p-8 overflow-y-auto space-y-6">
          {/* Role & Summary + Stack Strip */}
          <div className="grid md:grid-cols-12 gap-5 pb-5 border-b border-[var(--border-subtle)]">
            <div className="md:col-span-7">
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--accent-secondary)] font-semibold">
                Role &amp; Overview
              </div>
              <div className="mt-1 text-sm sm:text-base font-bold text-[var(--text-primary)]">
                {project.role}
              </div>
              <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.summary}
              </p>
            </div>

            <div className="md:col-span-5">
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--text-muted)] font-semibold mb-2.5">
                Technologies &amp; Stack
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech text-[11px] px-3 py-1 rounded-full bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Scope Filter Tabs */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-5">
              {[
                { id: "all", label: "All Responsibilities" },
                { id: "design", label: "UI/UX Design (Figma)", icon: Figma },
                { id: "engineering", label: "React.js & APIs", icon: Code2 },
              ].map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer border ${
                      active
                        ? "bg-[var(--text-primary)] text-[var(--bg-canvas)] border-transparent shadow-sm"
                        : "bg-[var(--bg-elevated)]/70 text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {Icon && <Icon className="w-3.5 h-3.5" />}
                    {t.label}
                  </button>
                );
              })}
            </div>

            <div
              className={`grid gap-4 ${
                tab === "all" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
              }`}
            >
              {(tab === "all" || tab === "design") && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl bg-[var(--bg-elevated)]/55 border border-[var(--border-subtle)] border-l-4 border-l-[var(--accent-primary)] p-4 sm:p-5"
                >
                  <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[var(--accent-primary)] font-semibold mb-3">
                    <Figma className="w-4 h-4" />
                    UI/UX Design &amp; Prototyping
                  </div>
                  <ul className="space-y-2.5">
                    {project.designScope.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {(tab === "all" || tab === "engineering") && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl bg-[var(--bg-elevated)]/55 border border-[var(--border-subtle)] border-l-4 border-l-[var(--accent-secondary)] p-4 sm:p-5"
                >
                  <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-wider text-[var(--accent-secondary)] font-semibold mb-3">
                    <Code2 className="w-4 h-4" />
                    React.js Development, REST APIs &amp; QA
                  </div>
                  <ul className="space-y-2.5">
                    {project.engineeringScope.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent-secondary)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="px-4 sm:px-7 py-3.5 sm:py-4 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 flex items-center justify-between shrink-0">
          <button
            onClick={() => onNavigate(-1)}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
            <span className="hidden sm:inline">Project</span>
          </button>
          <span className="hidden md:inline font-mono-tech text-[10px] tracking-widest uppercase text-[var(--text-muted)]">
            ESC to close · ← → to switch
          </span>
          <button
            onClick={() => onNavigate(1)}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
          >
            <span>Next</span>
            <span className="hidden sm:inline">Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
