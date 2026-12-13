import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUp, GraduationCap, Languages, Sparkles } from "lucide-react";
import { profile, projects, freelanceProjects } from "../data/resumeData";

const navItems = [
  { id: "universe", label: "Universe" },
  { id: "overview", label: "Overview" },
  { id: "about", label: "Craft & Flow" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Core Skills" },
  { id: "projects", label: "Projects" },
  { id: "freelance", label: "Freelance" },
  { id: "contact", label: "Contact" },
];

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 backdrop-blur-md">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 pt-14 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-[var(--border-subtle)]"
        >
          {/* Brand & Identity */}
          <div className="lg:col-span-4 space-y-4">
            <button
              onClick={() => scrollTo("universe")}
              className="inline-flex items-center gap-2.5 group cursor-pointer"
            >
              <span className="w-9 h-9 rounded-full bg-[var(--text-primary)] text-[var(--bg-canvas)] flex items-center justify-center font-mono-tech text-xs font-bold group-hover:bg-[var(--accent-primary)] transition-colors">
                {profile.shortName}
              </span>
              <div className="text-left">
                <div className="font-bold text-base text-[var(--text-primary)]">
                  {profile.name}
                </div>
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
                  UI/UX Designer &amp; React.js Developer
                </div>
              </div>
            </button>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
              5+ years of IT experience crafting Figma user flows, wireframes, reusable React.js interfaces, REST API integrations, and vibe-coded client applications.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]">
                <GraduationCap className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                {profile.education}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]">
                <Languages className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                {profile.languages.join(" · ")}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--text-muted)] font-semibold mb-4">
              Navigation
            </div>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Case Studies & Freelance */}
          <div className="lg:col-span-3">
            <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--text-muted)] font-semibold mb-4">
              Selected &amp; Vibe-Coded Work
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {projects.map((p) => (
                <button
                  key={p.id}
                  onClick={() => scrollTo("projects")}
                  className="text-left text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors truncate cursor-pointer"
                >
                  {p.title}
                </button>
              ))}
              {freelanceProjects.map((f) => (
                <button
                  key={f.id}
                  onClick={() => scrollTo("freelance")}
                  className="text-left text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors truncate cursor-pointer"
                >
                  {f.title}
                </button>
              ))}
            </div>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3 space-y-3">
            <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[var(--text-muted)] font-semibold mb-4">
              Connect Directly
            </div>

            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors break-all"
            >
              <Mail className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />
              <span>{profile.email}</span>
            </a>

            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-secondary)] transition-colors"
            >
              <Phone className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
              <span>{profile.phone}</span>
            </a>

            <div className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
              <MapPin className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
              <span>{profile.location}</span>
            </div>

            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] px-3 py-1.5 rounded-full bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20">
                <Sparkles className="w-3.5 h-3.5" />
                Open to UI/UX &amp; React.js Roles
              </span>
            </div>
          </div>
        </motion.div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()}{" "}
            <strong className="text-[var(--text-primary)]">{profile.name}</strong> · All
            rights reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="font-mono-tech text-[11px]">
              Figma · React.js · Tailwind CSS · AI-Assisted
            </span>
            <button
              onClick={() => scrollTo("universe")}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 text-[var(--text-primary)] font-semibold hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
            >
              Back to Top
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
