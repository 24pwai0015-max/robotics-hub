"use client";

import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Counter, Reveal } from "@/components/ui/motion";

const STATEMENT =
  "Robotics Hub is a two-year, self-funded programme to design, build and ship a personal AI robot. Not a tutorial. Not a kit. A real machine — engineered from first principles and documented so anyone can follow the build.";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const color = useTransform(progress, range, ["#586079", "#e9edf7"]);
  return (
    <motion.span style={{ opacity, color }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}

export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const words = STATEMENT.split(" ");

  const stats = [
    { n: 2, s: "", label: "Years", sub: "2026 → 2028" },
    { n: 500, p: "$", s: "", label: "Budget", sub: "Self-funded" },
    { n: 8, s: "", label: "Phases", sub: "Foundation → AI" },
    { n: 5, s: "", label: "Milestones", sub: "v0.1 → Final" },
  ];

  return (
    <section className="section">
      <div className="shell">
        <div className="mb-10 flex items-center gap-3">
          <span className="font-mono text-[0.7rem] text-dim">[01]</span>
          <span className="h-px w-8 bg-gradient-to-r from-cyan to-transparent" />
          <span className="eyebrow">The Mission</span>
        </div>
        <div ref={ref} className="relative">
          <p className="font-display text-[clamp(1.8rem,4.2vw,3.6rem)] font-normal leading-[1.15] tracking-[-0.03em]">
            {words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                {w}
              </Word>
            ))}
          </p>
        </div>

        <div className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="h-full">
              <div className="group relative h-full overflow-hidden bg-ink p-8 transition-colors duration-500 hover:bg-panel">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan/0 blur-2xl transition-all duration-700 group-hover:bg-cyan/20" />
                <div className="font-mono text-[10px] tracking-[0.25em] text-dim">0{i + 1}</div>
                <div className="mt-8 font-display text-[clamp(3rem,6vw,5rem)] font-medium leading-none tracking-[-0.05em]">
                  <Counter to={s.n} prefix={s.p} />
                </div>
                <div className="mt-4 text-fg">{s.label}</div>
                <div className="mt-1 font-mono text-xs text-dim">{s.sub}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
