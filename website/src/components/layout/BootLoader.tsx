"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const LINES = [
  "HUB.OS v2.0 — cold boot",
  "mounting /lab ............ ok",
  "probing /hardware ........ 14 devices",
  "loading /experiments ..... 9 records",
  "neural core .............. online",
];

/** First-visit boot sequence. Skipped for the rest of the session. */
export default function BootLoader() {
  const [show, setShow] = useState(true);
  const [line, setLine] = useState(0);
  const [pct, setPct] = useState(0);

  const skip = () => {
    sessionStorage.setItem("hub-booted", "1");
    document.documentElement.style.overflow = "";
    setShow(false);
  };

  useEffect(() => {
    if (sessionStorage.getItem("hub-booted")) {
      setShow(false);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") skip();
    };
    window.addEventListener("keydown", onKey);
    const start = performance.now();
    const DURATION = 1900;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / DURATION);
      setPct(Math.round(p * 100));
      setLine(Math.min(LINES.length, Math.floor(p * (LINES.length + 0.6))));
      if (p < 1) raf = requestAnimationFrame(tick);
      else timer = setTimeout(skip, 220);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (timer) clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-end bg-ink"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="absolute inset-0 bg-grid opacity-40 mask-radial" />
          <button
            onClick={skip}
            className="absolute right-6 top-6 z-10 rounded-full border border-line-2 bg-ink/80 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.2em] text-mute transition hover:border-cyan/50 hover:text-fg"
          >
            SKIP [ESC]
          </button>
          <div className="shell relative pb-[8vh] w-full">
            <div className="font-mono text-xs leading-7 text-mute">
              {LINES.slice(0, line).map((l, i) => (
                <motion.div key={l} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}>
                  <span className="text-cyan">›</span> {l}
                  {i === line - 1 && <span className="ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-cyan animate-blink" />}
                </motion.div>
              ))}
            </div>
            <div className="mt-10 flex items-end justify-between gap-6">
              <div className="font-display text-[clamp(3rem,12vw,10rem)] font-medium leading-none tracking-[-0.05em]">
                {String(pct).padStart(3, "0")}
                <span className="text-cyan">%</span>
              </div>
              <div className="hidden sm:block text-right font-mono text-[10px] tracking-[0.25em] text-dim">
                ROBOTICS HUB
                <br />
                INITIALISING
              </div>
            </div>
            <div className="mt-6 h-px w-full bg-line">
              <div className="h-px bg-gradient-to-r from-cyan to-violet" style={{ width: `${pct}%`, boxShadow: "0 0 12px #5cf2ff" }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
