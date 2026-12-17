import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { freelanceProjects } from "../data/resumeData";
import ProjectModal from "./ProjectModal";
import Tilt3DCard from "./Tilt3DCard";

export default function FreelanceSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleNavigate = (delta) => {
    if (activeIndex === null) return;
    setActiveIndex(
      (prev) => (prev + delta + freelanceProjects.length) % freelanceProjects.length
    );
  };

  return (
    <section id="freelance" className="py-16 sm:py-22 lg:py-28">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
              05 / Freelance Projects
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Vibe-coded applications{" "}
              <span className="text-editorial-accent">
                built for real operations.
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)]">
              End-to-end freelance applications built through vibe coding—combining rapid AI-assisted iteration with Figma UX flows and responsive React.js interfaces.
            </p>
          </motion.div>

          <div className="self-start md:self-auto inline-flex items-center gap-2 text-xs font-mono-tech px-3.5 py-2 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            {freelanceProjects.length} Vibe-Coded Builds
          </div>
        </div>

        {/* Responsive Grid: 1-col Mobile, 2-col Tablet, 4-col Widescreen */}
        <div className="mt-9 sm:mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
          {freelanceProjects.map((project, idx) => (
            <Tilt3DCard key={project.id} maxTilt={7} className="rounded-2xl sm:rounded-3xl">
              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setActiveIndex(idx)}
                className="group cursor-pointer h-full rounded-2xl sm:rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden shadow-sm hover:shadow-2xl hover:border-[var(--accent-primary)]/40 transition-[box-shadow,border-color] duration-300 flex flex-col"
              >
              {/* Showcase Visual */}
              <div className="relative overflow-hidden bg-[var(--bg-elevated)] aspect-[16/10]">
                <img
                  src={project.image}
                  alt={`${project.title} — ${project.subtitle}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/25 opacity-75 group-hover:opacity-55 transition-opacity" />

                {/* AR Hover Reticle Corners */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <span className="ar-bracket ar-tl" />
                  <span className="ar-bracket ar-tr" />
                  <span className="ar-bracket ar-bl" />
                  <span className="ar-bracket ar-br" />
                </div>

                {/* Single-row non-wrapping top badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] font-bold px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-white border border-white/15 shrink-0">
                    {project.number}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[var(--accent-primary)] text-white font-semibold shadow-sm shrink-0">
                    <Sparkles className="w-2.5 h-2.5" />
                    Vibe Coded
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--accent-secondary)] font-semibold truncate">
                    {project.category}
                  </div>
                  <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                    {project.title}
                  </h3>
                  <div className="font-serif-editorial italic text-[15px] text-[var(--text-secondary)] mt-0.5 line-clamp-1">
                    {project.subtitle}
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border-subtle)]">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="font-mono-tech text-[10px] px-2.5 py-1 rounded-full bg-[var(--bg-elevated)]/60 text-[var(--text-muted)]">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      Inspect Build
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[var(--bg-elevated)] text-[var(--text-primary)] group-hover:bg-[var(--accent-primary)] group-hover:text-white flex items-center justify-center transition-colors">
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </div>
              </motion.article>
            </Tilt3DCard>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <ProjectModal
            project={freelanceProjects[activeIndex]}
            onClose={() => setActiveIndex(null)}
            onNavigate={handleNavigate}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
