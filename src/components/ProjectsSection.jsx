import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { projects } from "../data/resumeData";
import ProjectModal from "./ProjectModal";
import CinematicShowreel from "./CinematicShowreel";
import Tilt3DCard from "./Tilt3DCard";

export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleNavigate = (delta) => {
    if (activeIndex === null) return;
    setActiveIndex((prev) => (prev + delta + projects.length) % projects.length);
  };

  return (
    <section
      id="projects"
      className="py-16 sm:py-22 lg:py-28 bg-[var(--bg-elevated)]/40 border-y border-[var(--border-subtle)]"
    >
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
              04 / Selected Projects
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Real-world platforms crafted from{" "}
              <span className="text-editorial-accent">
                Figma to React.js.
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)]">
              Tap any project card to explore full UX workflows, Figma deliverables, React.js implementation, and AI-assisted development details.
            </p>
          </motion.div>

          <div className="self-start md:self-auto inline-flex items-center gap-2 text-xs font-mono-tech px-3.5 py-2 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] shrink-0">
            <Layers className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            {projects.length} End-to-End Case Studies
          </div>
        </div>

        {/* Cinematic Widescreen Showreel */}
        <CinematicShowreel onSelectProject={(idx) => setActiveIndex(idx)} />

        {/* Bento Grid (Featured HOILQ spans 2 cols on xl, 3-col balanced bottom row) */}
        <div className="mt-9 sm:mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
          {projects.map((project, idx) => {
            const isFeatured = idx === 0;
            return (
              <Tilt3DCard
                key={project.id}
                maxTilt={6}
                className={`rounded-2xl sm:rounded-3xl ${isFeatured ? "md:col-span-2 xl:col-span-2" : ""}`}
              >
                <motion.article
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setActiveIndex(idx)}
                  className={`group cursor-pointer h-full rounded-2xl sm:rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden shadow-sm hover:shadow-2xl hover:border-[var(--accent-primary)]/40 transition-[box-shadow,border-color] duration-300 flex flex-col ${
                    isFeatured ? "lg:grid lg:grid-cols-12" : ""
                  }`}
                >
                {/* Project Photography */}
                <div
                  className={`relative overflow-hidden bg-[var(--bg-elevated)] ${
                    isFeatured ? "lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[340px]" : "aspect-[16/10]"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.subtitle}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70 group-hover:opacity-50 transition-opacity" />

                  {/* AR Hover Reticle Corners */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <span className="ar-bracket ar-tl" />
                    <span className="ar-bracket ar-tr" />
                    <span className="ar-bracket ar-bl" />
                    <span className="ar-bracket ar-br" />
                  </div>

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white border border-white/15 shrink-0">
                      {project.number}
                    </span>
                    <span className="font-mono-tech text-[10px] sm:text-[11px] px-2.5 sm:px-3 py-1 rounded-full bg-white/95 text-[#141413] font-medium truncate max-w-[72%]">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div
                  className={`p-5 sm:p-7 flex flex-col justify-between ${
                    isFeatured ? "lg:col-span-5" : ""
                  }`}
                >
                  <div>
                    <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--accent-secondary)] font-semibold">
                      {project.role}
                    </div>
                    <h3 className="mt-2 text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {project.title}{" "}
                      <span className="font-serif-editorial italic font-normal text-[var(--text-secondary)]">
                        — {project.subtitle}
                      </span>
                    </h3>
                    <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologies.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 6 && (
                        <span className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] text-[var(--text-muted)]">
                          +{project.technologies.length - 6}
                        </span>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                      <span className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                        Inspect Case Study
                      </span>
                      <span className="w-8 h-8 rounded-full bg-[var(--bg-elevated)] text-[var(--text-primary)] group-hover:bg-[var(--accent-primary)] group-hover:text-white flex items-center justify-center transition-colors">
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </div>
                </motion.article>
              </Tilt3DCard>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <ProjectModal
            project={projects[activeIndex]}
            onClose={() => setActiveIndex(null)}
            onNavigate={handleNavigate}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
