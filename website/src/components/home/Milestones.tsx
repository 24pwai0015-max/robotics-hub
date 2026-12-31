"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { SectionHeading } from "@/components/ui/motion";
import { milestones } from "@/data/lab";
import { cn } from "@/lib/utils";

export default function Milestones() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.5"] });
  const fill = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), { stiffness: 80, damping: 20 });

  return (
    <section className="section">
      <div className="shell">
        <SectionHeading
          index="05"
          eyebrow="Versioned Milestones"
          title="Shipped in releases, not one distant finish line."
          highlight={["releases,"]}
          align="center"
        />

        <div ref={ref} className="relative mt-24">
          {/* track */}
          <div className="absolute left-[18px] top-0 bottom-0 w-px bg-line md:left-0 md:right-0 md:top-[18px] md:bottom-auto md:h-px md:w-auto" />
          <motion.div style={{ scaleY: fill }} className="absolute left-[18px] top-0 bottom-0 w-px origin-top bg-gradient-to-b from-cyan to-violet md:hidden" />
          <motion.div style={{ scaleX: fill }} className="absolute left-0 right-0 top-[18px] hidden h-px origin-left bg-gradient-to-r from-cyan via-violet to-amber md:block" />

          <div className="grid gap-10 md:grid-cols-5 md:gap-6">
            {milestones.map((m, i) => (
              <motion.div
                key={m.v}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative pl-14 md:pl-0 md:pt-14"
              >
                <div className="absolute left-0 top-0 grid h-9 w-9 place-items-center">
                  {m.status === "active" && <span className="absolute h-9 w-9 animate-ping-slow rounded-full bg-cyan/30" />}
                  <span
                    className={cn(
                      "relative grid h-9 w-9 place-items-center rounded-full border font-mono text-[9px]",
                      m.status === "active" ? "border-cyan bg-cyan text-ink" : m.status === "next" ? "border-line-2 bg-panel text-fg" : "border-line bg-ink text-dim"
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className={cn("font-display text-4xl font-medium tracking-tight", m.status === "active" ? "text-gradient" : m.status === "next" ? "text-fg" : "text-dim")}>{m.v}</div>
                <div className="mt-3 text-fg">{m.t}</div>
                <div className="mt-1 text-sm text-mute">{m.d}</div>
                <div className="mt-4 font-mono text-[10px] tracking-[0.2em]">
                  {m.status === "active" ? <span className="text-cyan">● IN PROGRESS</span> : m.status === "next" ? <span className="text-amber">○ UP NEXT</span> : <span className="text-dim">○ LOCKED</span>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
