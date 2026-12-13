import { useMemo } from "react";

const PARTICLE_COUNT = 26;

function buildParticles() {
  // Deterministic pseudo-random layout so SSR/HMR stays consistent
  const shapes = ["circle", "ring", "diamond", "plus", "pill"];
  const colors = [
    "var(--accent-primary)",
    "var(--accent-secondary)",
    "var(--text-muted)",
    "var(--accent-primary)",
  ];

  return Array.from({ length: PARTICLE_COUNT }, (_, i) => {
    const seed1 = ((i * 73 + 19) % 100) / 100;
    const seed2 = ((i * 41 + 53) % 100) / 100;
    const seed3 = ((i * 29 + 11) % 100) / 100;

    return {
      id: i,
      shape: shapes[i % shapes.length],
      color: colors[i % colors.length],
      cx: Math.round(60 + seed1 * 1320),
      cy: Math.round(60 + seed2 * 820),
      size: Math.round(5 + seed3 * 13),
      opacity: +(0.18 + seed3 * 0.28).toFixed(2),
      duration: +(14 + seed1 * 16).toFixed(1),
      delay: +(-seed2 * 18).toFixed(1),
      variant: i % 3, // 3 distinct organic float paths
      blurred: i % 5 === 0,
    };
  });
}

export default function ParticleBackground() {
  const particles = useMemo(() => buildParticles(), []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="ambient-orb-1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.14" />
            <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ambient-orb-2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent-secondary)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--accent-secondary)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft ambient floating gradient orbs */}
        <circle
          cx="260"
          cy="240"
          r="260"
          fill="url(#ambient-orb-1)"
          className="svg-particle-orb-a"
        />
        <circle
          cx="1180"
          cy="660"
          r="290"
          fill="url(#ambient-orb-2)"
          className="svg-particle-orb-b"
        />

        {/* Floating vector particles */}
        {particles.map((p) => {
          const animClass =
            p.variant === 0
              ? "svg-particle-float-a"
              : p.variant === 1
                ? "svg-particle-float-b"
                : "svg-particle-float-c";

          return (
            <g
              key={p.id}
              transform={`translate(${p.cx} ${p.cy})`}
            >
              <g
                className={animClass}
                style={{
                  animationDuration: `${p.duration}s`,
                  animationDelay: `${p.delay}s`,
                  opacity: p.blurred ? p.opacity * 0.65 : p.opacity,
                }}
              >
                {p.shape === "circle" && (
                  <circle cx="0" cy="0" r={p.size * 0.55} fill={p.color} />
                )}

                {p.shape === "ring" && (
                  <circle
                    cx="0"
                    cy="0"
                    r={p.size * 0.72}
                    fill="none"
                    stroke={p.color}
                    strokeWidth="1.8"
                  />
                )}

                {p.shape === "diamond" && (
                  <rect
                    x={-p.size * 0.45}
                    y={-p.size * 0.45}
                    width={p.size * 0.9}
                    height={p.size * 0.9}
                    rx="2.5"
                    transform="rotate(45)"
                    fill="none"
                    stroke={p.color}
                    strokeWidth="1.6"
                  />
                )}

                {p.shape === "plus" && (
                  <g stroke={p.color} strokeWidth="1.8" strokeLinecap="round">
                    <line x1={-p.size * 0.5} y1="0" x2={p.size * 0.5} y2="0" />
                    <line x1="0" y1={-p.size * 0.5} x2="0" y2={p.size * 0.5} />
                  </g>
                )}

                {p.shape === "pill" && (
                  <rect
                    x={-p.size * 0.75}
                    y={-p.size * 0.25}
                    width={p.size * 1.5}
                    height={p.size * 0.5}
                    rx={p.size * 0.25}
                    fill={p.color}
                  />
                )}
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
