import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Layers, Box, Cpu, Figma, Code2, Radio, Rotate3d } from "lucide-react";

const spatialLayers = [
  {
    id: "wireframe",
    depth: 0,
    explodedZ: -36,
    label: "LAYER 01 · FIGMA WIREFRAME MESH",
    title: "User Flows & Spatial IA",
    icon: Figma,
    accent: "#D95D39",
    tags: ["Wireframes", "User Flows", "Visual Hierarchy"],
  },
  {
    id: "react",
    depth: 28,
    explodedZ: 34,
    label: "LAYER 02 · REACT COMPONENT PLANE",
    title: "Reusable UI & Tailwind Grid",
    icon: Code2,
    accent: "#2B5B50",
    tags: ["React Hooks", "Component UI", "Responsive"],
  },
  {
    id: "hud",
    depth: 56,
    explodedZ: 104,
    label: "LAYER 03 · AR HUD & LIVE REST APIS",
    title: "JSON Streams & Motion Depth",
    icon: Radio,
    accent: "#E8724E",
    tags: ["REST APIs", "JSON Sync", "60FPS Motion"],
  },
];

export default function SpatialLabSection() {
  const [exploded, setExploded] = useState(true);
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [hovering, setHovering] = useState(false);
  const stageRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 100, damping: 22, mass: 0.9 });
  const smoothY = useSpring(mouseY, { stiffness: 100, damping: 22, mass: 0.9 });

  const tiltX = useTransform(smoothY, [-0.5, 0.5], [24, 4]);
  const tiltY = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);

  const handleEnter = () => {
    setHovering(true);
  };

  const handleMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    setHovering(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section className="py-14 sm:py-20 relative overflow-hidden">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 backdrop-blur-xl p-6 sm:p-10 shadow-xl relative overflow-hidden"
        >
          {/* AR Corner Tracking Brackets */}
          <span className="ar-bracket ar-tl" />
          <span className="ar-bracket ar-tr" />
          <span className="ar-bracket ar-bl" />
          <span className="ar-bracket ar-br" />

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy & Controls */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[var(--accent-primary)] font-semibold px-3 py-1 rounded-full bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/20">
                <Box className="w-3.5 h-3.5" />
                Spatial AR/VR Motion Lab
              </div>

              <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                Multi-layer{" "}
                <span className="text-editorial-accent">
                  Z-depth architecture.
                </span>
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Move across the spatial viewport (or tap the controls below) to inspect how Figma wireframes, reusable React.js components, and live REST API data stack in 3D space.
              </p>

              {/* Interactive Controls */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                <button
                  onClick={() => setExploded((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                    exploded
                      ? "bg-[var(--text-primary)] text-[var(--bg-canvas)] border-transparent shadow"
                      : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]"
                  }`}
                >
                  <Layers className="w-4 h-4" />
                  {exploded ? "Exploded Z-Layers: ON" : "Stack Flat"}
                </button>

                <button
                  onClick={() => setAutoOrbit((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                    autoOrbit
                      ? "bg-[var(--accent-primary)] text-white border-transparent shadow"
                      : "bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-subtle)]"
                  }`}
                >
                  <Rotate3d className="w-4 h-4" />
                  {autoOrbit ? "VR Orbit: Active" : "Paused Orbit"}
                </button>
              </div>

              {/* Telemetry Readout */}
              <div className="mt-6 grid grid-cols-3 gap-2 pt-5 border-t border-[var(--border-subtle)] font-mono-tech text-[11px]">
                <div>
                  <div className="text-[var(--text-muted)]">PERSPECTIVE</div>
                  <div className="font-bold text-[var(--text-primary)] mt-0.5">1100px</div>
                </div>
                <div>
                  <div className="text-[var(--text-muted)]">Z-SPREAD</div>
                  <div className="font-bold text-[var(--accent-primary)] mt-0.5">
                    {exploded ? "140px" : "24px"}
                  </div>
                </div>
                <div>
                  <div className="text-[var(--text-muted)]">RENDER</div>
                  <div className="font-bold text-[var(--accent-secondary)] mt-0.5">60 FPS</div>
                </div>
              </div>
            </div>

            {/* Right 3D Spatial Viewport Stage */}
            <div
              ref={stageRef}
              onMouseEnter={handleEnter}
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              className="lg:col-span-7 relative h-[320px] sm:h-[380px] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 overflow-hidden flex items-center justify-center"
              style={{ perspective: "1100px" }}
            >
              {/* Spatial Floor Wireframe Grid */}
              <div className="absolute inset-0 opacity-35 pointer-events-none">
                <div className="spatial-stage-grid" />
              </div>

              {/* Animated Holographic Sweep */}
              <div className="ar-scanline pointer-events-none" />

              {/* Top HUD Bar */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono-tech text-[10px] text-[var(--text-muted)] pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--bg-surface)]/80 backdrop-blur-md border border-[var(--border-subtle)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] animate-pulse" />
                  AR VIEWPORT · TRACKING
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--bg-surface)]/80 backdrop-blur-md border border-[var(--border-subtle)]">
                  <Cpu className="w-3 h-3 text-[var(--accent-secondary)]" />
                  3D CSS MATRIX
                </span>
              </div>

              {/* 3D Isometric Stacked Layers */}
              <motion.div
                style={{
                  rotateX: autoOrbit && !hovering ? undefined : tiltX,
                  rotateY: autoOrbit && !hovering ? undefined : tiltY,
                  transformStyle: "preserve-3d",
                }}
                animate={
                  autoOrbit && !hovering
                    ? {
                        rotateX: [16, 23, 16],
                        rotateY: [-16, 16, -16],
                      }
                    : undefined
                }
                transition={
                  autoOrbit && !hovering
                    ? { duration: 11, repeat: Infinity, ease: "easeInOut" }
                    : { type: "spring", stiffness: 110, damping: 22 }
                }
                className="relative w-[240px] sm:w-[320px] h-[165px] sm:h-[195px]"
              >
                {spatialLayers.map((layer, index) => {
                  const Icon = layer.icon;
                  const zOffset = exploded ? layer.explodedZ : index * 10;
                  return (
                    <motion.div
                      key={layer.id}
                      animate={{ z: zOffset }}
                      transition={{ type: "spring", stiffness: 140, damping: 24, mass: 0.9 }}
                      style={{
                        transformStyle: "preserve-3d",
                        borderColor: layer.accent,
                      }}
                      className="absolute inset-0 rounded-2xl border bg-[var(--bg-surface)]/95 p-4 shadow-xl flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-mono-tech text-[9px] sm:text-[10px] font-bold tracking-wider"
                          style={{ color: layer.accent }}
                        >
                          {layer.label}
                        </span>
                        <span
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0"
                          style={{ backgroundColor: layer.accent }}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                      </div>

                      <div>
                        <div className="text-sm sm:text-base font-extrabold text-[var(--text-primary)]">
                          {layer.title}
                        </div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {layer.tags.map((t) => (
                            <span
                              key={t}
                              className="font-mono-tech text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
