import { useState } from "react";
import { motion } from "framer-motion";
import {
  Figma,
  Code2,
  Cpu,
  Layers,
  Globe,
  GitBranch,
  Sparkles,
  Smartphone,
  Braces,
  Workflow,
  Terminal,
  Palette,
  Image as ImageIcon,
  Film,
  Orbit,
  PenTool,
  MousePointer2,
  Wind,
  Github,
  LayoutTemplate,
  Heart,
  Zap,
  Blocks,
  Frame,
  MessageSquareCode,
  Box,
  Hammer,
} from "lucide-react";

const corePillars = [
  {
    title: "UI/UX Architecture",
    badge: "Figma First",
    icon: Figma,
    accent: "#D95D39",
    focus: "User flows, information architecture, wireframes, clickable prototypes & visual hierarchy.",
    tools: ["Figma", "User Flows", "Wireframing", "Prototyping"],
  },
  {
    title: "React.js Engineering",
    badge: "5+ Yrs IT",
    icon: Code2,
    accent: "#2B5B50",
    focus: "Reusable component systems, React Hooks, Redux state management & clean ES6+ JavaScript.",
    tools: ["React.js", "React Hooks", "Redux", "JavaScript (ES6+)"],
  },
  {
    title: "Responsive UI Systems",
    badge: "Mobile-First",
    icon: Smartphone,
    accent: "#B44C32",
    focus: "Desktop, tablet & mobile layouts built with Tailwind CSS, Bootstrap, SASS, Flexbox & Grid.",
    tools: ["Tailwind CSS", "Bootstrap", "SASS", "CSS Grid & Flexbox"],
  },
  {
    title: "API & Agile Delivery",
    badge: "Production",
    icon: Workflow,
    accent: "#52514D",
    focus: "REST API integration, JSON data handling, cross-browser QA, Git, SVN & Agile/Scrum.",
    tools: ["REST APIs", "JSON / AJAX", "Git & SVN", "Agile / Scrum"],
  },
];

const techTiles = [
  { name: "Figma", group: "Design", icon: Figma, color: "#D95D39" },
  { name: "React.js", group: "Front-End", icon: Code2, color: "#2B5B50" },
  { name: "JavaScript ES6+", group: "Language", icon: Braces, color: "#C48A28" },
  { name: "Tailwind CSS", group: "Styling", icon: Palette, color: "#2B5B50" },
  { name: "HTML5 & CSS3", group: "Web Core", icon: Globe, color: "#D95D39" },
  { name: "React Hooks", group: "State", icon: Layers, color: "#2B5B50" },
  { name: "Redux", group: "State", icon: Cpu, color: "#7C5E3C" },
  { name: "Bootstrap & SASS", group: "Styling", icon: Smartphone, color: "#B44C32" },
  { name: "REST APIs & JSON", group: "Integration", icon: Workflow, color: "#2B5B50" },
  { name: "jQuery & AJAX", group: "Web Tech", icon: Terminal, color: "#52514D" },
  { name: "Git & SVN", group: "Version Control", icon: GitBranch, color: "#D95D39" },
  { name: "WordPress & VS Code", group: "Tools", icon: Layers, color: "#52514D" },
  { name: "Adobe Photoshop", group: "Visual Edit", icon: ImageIcon, color: "#1F6354" },
  { name: "Filmora", group: "Video Edit", icon: Film, color: "#D94E2B" },
];

const aiEcosystem = [
  { name: "Antigravity", role: "Agentic Coding & UI Refinement", icon: Orbit, color: "#E8724E" },
  { name: "Claude Design", role: "UI/UX & React Component Synthesis", icon: PenTool, color: "#E07A5F" },
  { name: "Cursor", role: "AI Code Editor & Multi-File Refactoring", icon: MousePointer2, color: "#EAE2D6" },
  { name: "Windsurf", role: "AI IDE & Interactive Debugging", icon: Wind, color: "#4E9A88" },
  { name: "GitHub Copilot", role: "Inline Code & Boilerplate Assist", icon: Github, color: "#A3B8CC" },
  { name: "v0.dev", role: "AI UI Component & Tailwind Generation", icon: LayoutTemplate, color: "#F5F2EB" },
  { name: "Lovable.dev", role: "Full-Stack App Vibe Coding", icon: Heart, color: "#E86F7A" },
  { name: "Bolt.new", role: "Browser-Based Rapid App Prototyping", icon: Zap, color: "#E5A93C" },
  { name: "Builder.io", role: "Visual Headless UI & Design-to-Code", icon: Blocks, color: "#63B3A1" },
  { name: "Anima", role: "Figma to React & Responsive Export", icon: Frame, color: "#E8724E" },
  { name: "Gemini AI", role: "Architecture & Problem Solving", icon: Sparkles, color: "#7AA2F7" },
  { name: "ChatGPT", role: "Workflow Drafting & JS Logic", icon: MessageSquareCode, color: "#52B788" },
  { name: "Blackbox", role: "Code Search & Rapid Prototyping", icon: Box, color: "#C48A28" },
  { name: "Build AI", role: "Rapid UI Scaffolding & Iteration", icon: Hammer, color: "#E88D67" },
];

export default function SkillsShowcaseSection() {
  const [hoveredTile, setHoveredTile] = useState(null);

  return (
    <section
      id="tech-stack"
      className="py-16 sm:py-22 lg:py-26 relative overflow-hidden"
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 space-y-10 sm:space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="font-mono-tech text-xs uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
              Skills Matrix &amp; AI Ecosystem
            </div>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Tools, frameworks &amp;{" "}
              <span className="text-editorial-accent">
                AI-assisted velocity.
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)]">
              A structured look at the daily engineering stack, design systems, and 14 AI-assisted &amp; vibe-coding tools used across production and freelance projects.
            </p>
          </motion.div>

          <div className="self-start md:self-auto inline-flex items-center gap-2 text-xs font-mono-tech px-3.5 py-2 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-secondary)] shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            Design · Front-End · Vibe Coding
          </div>
        </div>

        {/* 4 Core Engineering & Design Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {corePillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl sm:rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-sm hover:shadow-xl transition-[box-shadow,border-color] duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm"
                      style={{ backgroundColor: pillar.accent }}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold text-[var(--text-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {pillar.focus}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
                  {pillar.tools.map((t) => (
                    <span
                      key={t}
                      className="font-mono-tech text-[10px] px-2.5 py-1 rounded-lg bg-[var(--bg-elevated)]/80 text-[var(--text-primary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Tech Tiles Grid */}
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/85 p-5 sm:p-7 lg:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div className="font-mono-tech text-xs uppercase tracking-widest text-[var(--text-primary)] font-bold">
              Core Technologies &amp; Methods
            </div>
            <div className="font-mono-tech text-[11px] text-[var(--text-muted)]">
              {hoveredTile ? `Selected: ${hoveredTile}` : "Hover or tap any technology"}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7 gap-3">
            {techTiles.map((tile, idx) => {
              const Icon = tile.icon;
              return (
                <motion.div
                  key={tile.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                  whileHover={{ y: -3, scale: 1.02 }}
                  onMouseEnter={() => setHoveredTile(`${tile.name} · ${tile.group}`)}
                  onMouseLeave={() => setHoveredTile(null)}
                  className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/55 hover:bg-[var(--bg-surface)] hover:border-[var(--accent-primary)]/45 p-3.5 sm:p-4 transition-[background-color,border-color,box-shadow] duration-200 hover:shadow-md cursor-default"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="w-4 h-4" style={{ color: tile.color }} />
                    <span className="font-mono-tech text-[9px] uppercase tracking-wider text-[var(--text-muted)]">
                      {tile.group}
                    </span>
                  </div>
                  <div className="mt-2.5 text-xs sm:text-sm font-bold text-[var(--text-primary)] truncate">
                    {tile.name}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* AI-Assisted & Vibe Coding Ecosystem Band */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-[#141413] text-[#F5F2EB] p-6 sm:p-8 lg:p-10 border border-white/10 shadow-xl relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-[-5%] w-72 h-72 rounded-full opacity-40"
            style={{
              background:
                "radial-gradient(circle, rgba(232, 114, 78, 0.35) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[#E8724E] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                AI-Assisted &amp; Vibe Coding Stack
              </div>
              <h3 className="mt-1.5 text-xl sm:text-2xl font-extrabold text-white">
                14 AI &amp; vibe-coding tools integrated with manual code review &amp; UI validation
              </h3>
            </div>
            <span className="self-start lg:self-auto font-mono-tech text-xs px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#EAE2D6]">
              Human-Reviewed Delivery
            </span>
          </div>

          <div className="relative z-10 mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {aiEcosystem.map((tool) => {
              const Icon = tool.icon;
              return (
                <div
                  key={tool.name}
                  className="group rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#E8724E]/50 p-4 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-lg bg-white/[0.06] border border-white/10 group-hover:border-[#E8724E]/40 flex items-center justify-center shrink-0 transition-colors">
                        <Icon className="w-4 h-4" style={{ color: tool.color }} />
                      </span>
                      <span className="font-bold text-sm text-white truncate">
                        {tool.name}
                      </span>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-[#4E9A88] shrink-0" />
                  </div>
                  <div className="mt-2.5 text-xs text-[#C5C1B7] leading-relaxed">
                    {tool.role}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
