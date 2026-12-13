import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { experiences } from "../data/resumeData";

export default function ExperienceSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="py-16 sm:py-22 lg:py-28 bg-[var(--bg-elevated)]/40 border-y border-[var(--border-subtle)]">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
            02 / Professional Experience
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
            5+ years building{" "}
            <span className="text-editorial-accent">
              production interfaces.
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)]">
            Collaborating across design, backend engineering, and product teams in Agile/Scrum environments.
          </p>
        </motion.div>

        <div ref={containerRef} className="mt-10 sm:mt-14 relative pl-7 sm:pl-12">
          {/* Static track line */}
          <div className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-[var(--border-subtle)]" />
          {/* Animated scroll-drawn line */}
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-[var(--accent-primary)] origin-top"
          />

          <div className="space-y-8 sm:space-y-10">
            {experiences.map((exp, index) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-2xl sm:rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-7 lg:p-8 shadow-sm hover:shadow-xl hover:border-[var(--accent-primary)]/35 transition-[box-shadow,border-color] duration-300"
              >
                {/* Timeline node aligned to track center */}
                <span className="absolute -left-[25px] sm:-left-[40px] top-7 sm:top-8 w-4 h-4 rounded-full bg-[var(--bg-canvas)] border-[3px] border-[var(--accent-primary)] shadow" />

                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
                  <div>
                    <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono-tech uppercase tracking-wider text-[var(--accent-secondary)] font-semibold">
                      <Briefcase className="w-3.5 h-3.5 shrink-0" />
                      <span>{exp.focus}</span>
                    </div>
                    <h3 className="mt-1.5 text-lg sm:text-2xl font-extrabold text-[var(--text-primary)]">
                      {exp.role}
                    </h3>
                    <div className="text-sm sm:text-base font-medium text-[var(--text-secondary)] mt-0.5">
                      {exp.company}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] text-xs font-mono-tech font-medium text-[var(--text-primary)] border border-[var(--border-subtle)]">
                      <Calendar className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                      {exp.period}
                    </span>
                    <span className="px-3 py-1.5 rounded-full bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] text-xs font-mono-tech font-semibold">
                      {exp.duration}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-3.5">
                  {exp.highlights.map((bullet, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.05 * idx }}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-tech text-[11px] px-3 py-1 rounded-full bg-[var(--bg-elevated)]/80 text-[var(--text-primary)] border border-[var(--border-subtle)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
