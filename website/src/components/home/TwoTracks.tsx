"use client";

import { motion } from "framer-motion";
import { Brain, Cog } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui/motion";
import { tracks } from "@/data/lab";

function TrackList({ items, side, color }: { items: string[]; side: "left" | "right"; color: string }) {
  return (
    <ul className="space-y-2.5">
      {items.map((t, i) => (
        <motion.li
          key={t}
          initial={{ opacity: 0, x: side === "left" ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={`group flex items-center gap-3 rounded-xl border border-line bg-panel/60 px-4 py-3 transition hover:border-line-2 ${side === "right" ? "flex-row-reverse text-right" : ""}`}
        >
          <span className="font-mono text-[10px] text-dim">{String(i + 1).padStart(2, "0")}</span>
          <span className="flex-1 text-sm text-fg">{t}</span>
          <span className="h-1.5 w-1.5 rounded-full transition-all group-hover:scale-150" style={{ background: color, boxShadow: `0 0 8px ${color}` }} />
        </motion.li>
      ))}
    </ul>
  );
}

export default function TwoTracks() {
  return (
    <section className="section overflow-hidden">
      <div className="shell">
        <SectionHeading
          index="02"
          eyebrow="Two-Track System"
          title="A brain and a body, converging into one machine."
          highlight={["brain", "body"]}
          desc="Robotics Hub runs two parallel tracks. The AI track builds RoboNova's decision-making; the robotics track builds its physical form. They meet at the final milestone."
        />

        <div className="mt-20 grid items-center gap-10 lg:grid-cols-[1fr_1.1fr_1fr]">
          <div>
            <Reveal className="mb-6 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet/15 text-violet"><Brain size={18} /></span>
              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] text-dim">TRACK 01</div>
                <div className="font-display text-xl">Brain · AI</div>
              </div>
            </Reveal>
            <TrackList items={tracks.brain} side="left" color="#8f7dff" />
          </div>

          {/* Convergence diagram */}
          <Reveal className="relative order-first aspect-square w-full lg:order-none">
            <svg viewBox="0 0 400 400" className="h-full w-full">
              <defs>
                <linearGradient id="tt-v" x1="0" x2="1"><stop offset="0" stopColor="#8f7dff" stopOpacity="0" /><stop offset="1" stopColor="#8f7dff" /></linearGradient>
                <linearGradient id="tt-a" x1="1" x2="0"><stop offset="0" stopColor="#ffb547" stopOpacity="0" /><stop offset="1" stopColor="#ffb547" /></linearGradient>
                <radialGradient id="tt-core"><stop offset="0" stopColor="#5cf2ff" stopOpacity=".9" /><stop offset="1" stopColor="#5cf2ff" stopOpacity="0" /></radialGradient>
              </defs>
              {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                const y = 50 + i * 50;
                return (
                  <g key={i}>
                    <motion.path
                      d={`M0 ${y} C 120 ${y}, 140 200, 200 200`}
                      stroke="url(#tt-v)"
                      strokeWidth="1.2"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.6, delay: i * 0.08, ease: "easeInOut" }}
                    />
                    <motion.path
                      d={`M400 ${y} C 280 ${y}, 260 200, 200 200`}
                      stroke="url(#tt-a)"
                      strokeWidth="1.2"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.6, delay: i * 0.08, ease: "easeInOut" }}
                    />
                    {/* traveling pulses */}
                    <circle r="2.5" fill="#c3b9ff">
                      <animateMotion dur={`${2.4 + i * 0.2}s`} repeatCount="indefinite" path={`M0 ${y} C 120 ${y}, 140 200, 200 200`} />
                    </circle>
                    <circle r="2.5" fill="#ffd48a">
                      <animateMotion dur={`${2.6 + i * 0.15}s`} repeatCount="indefinite" path={`M400 ${y} C 280 ${y}, 260 200, 200 200`} />
                    </circle>
                  </g>
                );
              })}
              <circle cx="200" cy="200" r="70" fill="url(#tt-core)" opacity=".35">
                <animate attributeName="r" values="60;78;60" dur="3s" repeatCount="indefinite" />
              </circle>
              <motion.circle cx="200" cy="200" r="46" fill="#04050a" stroke="#5cf2ff" strokeWidth="1.2" />
              <motion.circle
                cx="200"
                cy="200"
                r="56"
                fill="none"
                stroke="#5cf2ff"
                strokeOpacity=".4"
                strokeDasharray="4 8"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                style={{ originX: "200px", originY: "200px" }}
              />
              <text x="200" y="196" textAnchor="middle" className="fill-fg font-display" fontSize="15" fontWeight="500">RoboNova</text>
              <text x="200" y="214" textAnchor="middle" className="fill-cyan font-mono" fontSize="8" letterSpacing="2">INTEGRATED</text>
            </svg>
          </Reveal>

          <div>
            <Reveal className="mb-6 flex items-center justify-end gap-3 text-right">
              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] text-dim">TRACK 02</div>
                <div className="font-display text-xl">Body · Robotics</div>
              </div>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber/15 text-amber"><Cog size={18} /></span>
            </Reveal>
            <TrackList items={tracks.body} side="right" color="#ffb547" />
          </div>
        </div>
      </div>
    </section>
  );
}
