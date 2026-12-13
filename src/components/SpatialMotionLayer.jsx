import { motion, AnimatePresence } from "framer-motion";

export default function SpatialMotionLayer({ enabled = true }) {
  return (
    <AnimatePresence>
      {enabled && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[1] overflow-hidden select-none"
        >
          {/* 3D VR Perspective Horizon Grid (top & bottom depth planes) */}
          <div className="vr-perspective-stage absolute inset-x-0 top-0 h-[55vh] opacity-35 dark:opacity-45">
            <div className="vr-perspective-grid-top" />
          </div>

          <div className="vr-perspective-stage absolute inset-x-0 bottom-0 h-[42vh] opacity-25 dark:opacity-35">
            <div className="vr-perspective-grid-bottom" />
          </div>

          {/* Floating AR/VR SVG Gyroscopes & 3D Wireframe Polyhedra */}
          <svg
            className="w-full h-full"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Top-Right AR Gyroscope Ring System */}
            <g transform="translate(1240 170)" className="opacity-35 dark:opacity-45">
              <circle
                cx="0"
                cy="0"
                r="112"
                fill="none"
                stroke="var(--accent-primary)"
                strokeWidth="1"
                strokeDasharray="6 10"
                className="ar-spin-slow"
              />
              <circle
                cx="0"
                cy="0"
                r="82"
                fill="none"
                stroke="var(--accent-secondary)"
                strokeWidth="1.2"
                strokeDasharray="24 14 4 14"
                className="ar-spin-reverse"
              />
              <circle
                cx="0"
                cy="0"
                r="46"
                fill="none"
                stroke="var(--text-muted)"
                strokeWidth="0.9"
                strokeDasharray="2 6"
                className="ar-spin-slow"
              />
              {/* Crosshair ticks */}
              <g stroke="var(--accent-primary)" strokeWidth="1.2" opacity="0.7">
                <line x1="-126" y1="0" x2="-102" y2="0" />
                <line x1="102" y1="0" x2="126" y2="0" />
                <line x1="0" y1="-126" x2="0" y2="-102" />
                <line x1="0" y1="102" x2="0" y2="126" />
              </g>
            </g>

            {/* Bottom-Left Spatial Reticle & Isometric Wireframe Cube */}
            <g transform="translate(150 690)" className="opacity-30 dark:opacity-40">
              <circle
                cx="0"
                cy="0"
                r="74"
                fill="none"
                stroke="var(--accent-secondary)"
                strokeWidth="1"
                strokeDasharray="10 8"
                className="ar-spin-reverse"
              />
              <g className="ar-cube-float" stroke="var(--accent-primary)" strokeWidth="1.3" fill="none">
                {/* Isometric Wireframe Cube */}
                <polygon points="0,-28 24,-14 24,14 0,28 -24,14 -24,-14" />
                <polyline points="-24,-14 0,0 24,-14" />
                <line x1="0" y1="0" x2="0" y2="28" />
                <polyline points="-24,14 0,0 24,14" strokeDasharray="3 3" opacity="0.55" />
              </g>
            </g>

            {/* Mid-Right Floating Isometric Octahedron Wireframe */}
            <g transform="translate(1320 620)" className="opacity-25 dark:opacity-35">
              <g className="ar-cube-float-alt" stroke="var(--accent-secondary)" strokeWidth="1.2" fill="none">
                <polygon points="0,-32 26,0 0,32 -26,0" />
                <line x1="-26" y1="0" x2="26" y2="0" />
                <line x1="0" y1="-32" x2="0" y2="32" strokeDasharray="3 3" opacity="0.6" />
              </g>
            </g>
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
