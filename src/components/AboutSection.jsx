import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Code, Sparkles, GraduationCap, Languages } from "lucide-react";
import { profile } from "../data/resumeData";

const workflowStages = [
  {
    id: "ux",
    step: "01",
    title: "UX Discovery & Figma Systems",
    icon: Layers,
    description:
      "Translate business workflows into structured user flows, information architecture, wireframes, high-fidelity UI mockups, and clickable Figma prototypes with clear visual hierarchy.",
    deliverables: ["User Flows", "Information Architecture", "Wireframes", "Interactive Prototypes"],
  },
  {
    id: "react",
    step: "02",
    title: "Reusable React.js Engineering",
    icon: Code,
    description:
      "Convert approved Figma screens into responsive, component-based React.js applications using React Hooks, Redux, ES6+ JavaScript, Tailwind CSS, Bootstrap, and mobile-first layouts.",
    deliverables: ["Reusable Components", "React Hooks & Redux", "Tailwind CSS", "Cross-Browser QA"],
  },
  {
    id: "api",
    step: "03",
    title: "API Integration & AI Acceleration",
    icon: Sparkles,
    description:
      "Connect screens to REST APIs and JSON payloads for live orders, records, and dashboards—accelerated responsibly with Antigravity, Claude Design, Windsurf, Copilot, and Gemini AI.",
    deliverables: ["REST APIs & JSON", "Agile / Scrum & Git", "AI Code Refinement", "UI Defect Resolution"],
  },
];

export default function AboutSection() {
  const [activeStage, setActiveStage] = useState(0);
  const current = workflowStages[activeStage];

  return (
    <section id="about" className="py-16 sm:py-22 lg:py-28">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid md:grid-cols-12 gap-8 md:gap-10 lg:gap-14 items-center">
          {/* Studio Portrait Photo Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 max-w-sm mx-auto w-full md:max-w-none"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 sm:p-3 shadow-xl">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
                <img
                  src={profile.images.studioDesigner}
                  alt="Katakam Prasad working on wireframes and code"
                  className="w-full h-full object-cover object-top hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="font-mono-tech text-[11px] uppercase tracking-wider text-white/80">
                    Education & Languages
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/15 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                      <GraduationCap className="w-3.5 h-3.5 text-[#E8724E]" />
                      {profile.education}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/15 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                      <Languages className="w-3.5 h-3.5 text-[#4E9A88]" />
                      {profile.languages.join(" · ")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Professional Summary & Interactive Process */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7"
          >
            <div className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
              01 / Craft &amp; Summary
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              One continuous workflow from{" "}
              <span className="text-editorial-accent">
                wireframe to production.
              </span>
            </h2>
            <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {profile.summary}
            </p>

            {/* Interactive 3-Step Workflow Tabs */}
            <div className="mt-7 sm:mt-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-6 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-5">
                {workflowStages.map((stage, idx) => {
                  const Icon = stage.icon;
                  const isActive = idx === activeStage;
                  return (
                    <button
                      key={stage.id}
                      onClick={() => setActiveStage(idx)}
                      className={`relative rounded-2xl p-3 text-left transition-all cursor-pointer border flex sm:block items-center justify-between gap-3 ${
                        isActive
                          ? "border-[var(--accent-primary)]/40 bg-[var(--bg-elevated)]/70"
                          : "border-[var(--border-subtle)] sm:border-transparent hover:bg-[var(--bg-elevated)]/40"
                      }`}
                    >
                      <div className="flex items-center gap-2 sm:justify-between">
                        <span className="font-mono-tech text-[11px] font-semibold text-[var(--accent-primary)]">
                          {stage.step}
                        </span>
                        <Icon
                          className={`w-4 h-4 ${
                            isActive ? "text-[var(--accent-primary)]" : "text-[var(--text-muted)]"
                          }`}
                        />
                      </div>
                      <div className="sm:mt-1.5 text-xs sm:text-sm font-bold text-[var(--text-primary)] sm:line-clamp-1">
                        {stage.title.split(" ")[0]} {stage.title.split(" ")[1]}
                      </div>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {current.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {current.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {current.deliverables.map((d) => (
                      <span
                        key={d}
                        className="font-mono-tech text-[11px] px-3 py-1 rounded-full bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
