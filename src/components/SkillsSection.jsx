import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillCategories } from "../data/resumeData";

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const visibleCategories =
    selectedCategory === "all"
      ? skillCategories.filter((c) => c.id !== "all")
      : skillCategories.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="py-16 sm:py-22 lg:py-28">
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
              03 / Core Skills &amp; Stack
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Design precision meets{" "}
              <span className="text-editorial-accent">
                modern front-end craft.
              </span>
            </h2>
          </motion.div>

          <div className="text-xs font-mono-tech text-[var(--text-muted)]">
            Filter by discipline ↓
          </div>
        </div>

        {/* Interactive Filter Pills */}
        <div className="mt-6 sm:mt-8 flex flex-wrap gap-2">
          {skillCategories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer border ${
                  isActive
                    ? "text-[var(--bg-canvas)] border-transparent"
                    : "text-[var(--text-secondary)] border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)]/40"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillFilterPill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[var(--text-primary)] -z-10"
                  />
                )}
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Bento Grid of Capabilities */}
        <motion.div layout className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((cat) => (
              <motion.div
                layout
                key={cat.id}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -8 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`group rounded-2xl sm:rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 hover:shadow-xl transition-[box-shadow,border-color] duration-300 ${
                  selectedCategory !== "all" ? "sm:col-span-2 lg:col-span-3 xl:col-span-4" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: cat.accent }}
                  />
                  <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                    {cat.items.length} skills
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-extrabold text-[var(--text-primary)]">
                  {cat.label}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {cat.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {cat.items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-3 py-1.5 rounded-xl text-xs font-medium bg-[var(--bg-elevated)]/80 text-[var(--text-primary)] border border-[var(--border-subtle)] group-hover:border-[var(--accent-primary)]/25 transition-colors"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
