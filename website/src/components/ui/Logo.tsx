"use client";

import { motion } from "framer-motion";

/** Animated "hub" mark: hexagon frame + orbiting node + core (theme-aware). */
export function Logo({ size = 34 }: { size?: number }) {
  return (
    <motion.svg width={size} height={size} viewBox="0 0 40 40" fill="none" whileHover="hover" initial="rest" animate="rest">
      <defs>
        <linearGradient id="lg-hub" x1="0" y1="0" x2="40" y2="40">
          <stop offset="0" stopColor="var(--color-cyan)" />
          <stop offset="1" stopColor="var(--color-violet)" />
        </linearGradient>
      </defs>
      <motion.path
        d="M20 2.5 35.2 11.25v17.5L20 37.5 4.8 28.75v-17.5L20 2.5Z"
        stroke="url(#lg-hub)"
        strokeWidth="1.6"
        variants={{ rest: { rotate: 0 }, hover: { rotate: 60 } }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ originX: "50%", originY: "50%" }}
      />
      <path d="M20 10v6M20 24v6M11.5 15l5 3M23.5 22l5 3M11.5 25l5-3M23.5 18l5-3" stroke="var(--color-cyan)" strokeOpacity=".45" strokeWidth="1.2" />
      <motion.circle cx="20" cy="20" r="4" fill="url(#lg-hub)" variants={{ rest: { scale: 1 }, hover: { scale: 1.3 } }} />
      <motion.g animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} style={{ originX: "20px", originY: "20px" }}>
        <circle cx="20" cy="5.5" r="1.8" fill="#fff" />
      </motion.g>
    </motion.svg>
  );
}
