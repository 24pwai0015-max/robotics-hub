"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Check, Lock, Play } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { Reveal, SectionHeading, Spotlight, StatusDot } from "@/components/ui/motion";
import { currentFocus, method, phases, week } from "@/data/lab";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

function Ring({ value, size = 150 }: { value: number; size?: number }) {
  const r = size / 2 - 8;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} stroke="#1a2032" strokeWidth="6" fill="none" />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke="url(#ring-g)"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        strokeDasharray={c}
        initial={{ strokeDashoffset: c }}
        whileInView={{ strokeDashoffset: c * (1 - value / 100) }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease }}
      />
      <defs>
        <linearGradient id="ring-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5cf2ff" />
          <stop offset="1" stopColor="#8f7dff" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function CurrentFocus() {
  return (
    <section className="pb-10">
      <div className="shell">
        <Reveal>
          <Spotlight className="panel scanline relative grid gap-10 overflow-hidden p-8 md:grid-cols-[auto_1fr_auto] md:items-center md:p-10">
            <div className="relative grid place-items-center">
              <Ring value={phases[0].progress} />
              <div className="absolute text-center">
                <div className="font-display text-4xl font-medium">{phases[0].progress}%</div>
                <div className="font-mono text-[9px] tracking-[0.2em] text-dim">PHASE 0</div>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.25em] text-cyan">
                <StatusDot color="#5cf2ff" /> NOW STUDYING
              </div>
              <h3 className="mt-4 font-display text-3xl tracking-tight md:text-4xl">{currentFocus.title}</h3>
              <div className="mt-2 font-mono text-xs text-dim">
                {currentFocus.phase} / {currentFocus.week} / {currentFocus.day}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {currentFocus.bullets.map((b) => (
                  <span key={b} className="rounded-full border border-line-2 bg-white/[0.02] px-3 py-1.5 text-xs text-mute">
                    {b}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-6 border-t border-line pt-6 md:grid-cols-1 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              {[
                ["12", "Schematics"],
                ["100%", "Last quiz"],
                ["13", "Days logged"],
              ].map(([v, k]) => (
                <div key={k}>
                  <div className="font-display text-2xl">{v}</div>
                  <div className="font-mono text-[10px] tracking-wider text-dim">{k}</div>
                </div>
              ))}
            </div>
          </Spotlight>
        </Reveal>
      </div>
    </section>
  );
}

function Method() {
  return (
    <section className="section">
      <div className="shell">
        <SectionHeading index="01" eyebrow="The Method" title="First learn. Then implement." highlight={["implement."]} desc="Every topic moves through the same seven gates. Fundamentals are never skipped — that's the whole point." />

        <div className="relative mt-20">
          <div className="absolute left-0 right-0 top-[27px] hidden h-px bg-line lg:block" />
          <motion.div
            className="absolute top-[26px] hidden h-[3px] w-24 rounded-full bg-gradient-to-r from-transparent via-cyan to-transparent blur-[1px] lg:block"
            animate={{ left: ["-5%", "100%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-7 lg:gap-3">
            {method.map((m, i) => (
              <motion.div
                key={m.k}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.8, ease }}
                className="group"
              >
                <div className="relative mb-6 grid h-14 w-14 place-items-center rounded-2xl border border-line-2 bg-ink font-mono text-sm text-mute transition-all duration-500 group-hover:-translate-y-1 group-hover:border-cyan group-hover:text-cyan group-hover:shadow-[0_0_30px_rgba(92,242,255,0.25)]">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="font-display text-lg tracking-tight">{m.k}</div>
                <p className="mt-1 text-sm leading-relaxed text-dim transition-colors group-hover:text-mute">{m.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Phases() {
  const [sel, setSel] = useState(0);
  const p = phases[sel];

  return (
    <section className="section">
      <div className="shell">
        <SectionHeading index="02" eyebrow="The Curriculum" title="Eight phases from zero to an AI robot." highlight={["AI"]} />

        <div className="mt-16 grid gap-6 lg:grid-cols-[380px_1fr]">
          {/* list */}
          <div className="panel p-2">
            {phases.map((ph, i) => (
              <button
                key={ph.id}
                onClick={() => setSel(i)}
                className="relative flex w-full items-center gap-4 rounded-2xl px-4 py-3.5 text-left"
              >
                {sel === i && <motion.span layoutId="phase-sel" className="absolute inset-0 rounded-2xl bg-white/[0.05] ring-1 ring-cyan/25" transition={{ type: "spring", stiffness: 400, damping: 35 }} />}
                <span
                  className={cn(
                    "relative grid h-8 w-8 shrink-0 place-items-center rounded-full border text-[10px]",
                    ph.status === "active" ? "border-cyan bg-cyan/10 text-cyan" : ph.status === "next" ? "border-amber/50 text-amber" : "border-line text-dim"
                  )}
                >
                  {ph.status === "done" ? <Check size={12} /> : ph.status === "active" ? <Play size={10} fill="currentColor" /> : ph.status === "locked" ? <Lock size={11} /> : ph.id}
                </span>
                <span className="relative flex-1">
                  <span className="block font-mono text-[9px] tracking-[0.2em] text-dim">PHASE {String(ph.id).padStart(2, "0")}</span>
                  <span className={cn("block text-[15px]", sel === i ? "text-fg" : "text-mute")}>{ph.title}</span>
                </span>
                <span className="relative font-mono text-[10px] text-dim">{ph.duration}</span>
              </button>
            ))}
          </div>

          {/* detail */}
          <div className="panel relative min-h-[460px] overflow-hidden p-8 md:p-12">
            <div className="pointer-events-none absolute -right-6 -top-16 select-none font-display text-[16rem] font-semibold leading-none tracking-tighter text-white/[0.025]">
              {String(p.id).padStart(2, "0")}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={p.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.45, ease }} className="relative">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[10px] tracking-[0.25em] text-cyan">PHASE {String(p.id).padStart(2, "0")}</span>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 font-mono text-[9px] tracking-widest",
                      p.status === "active" ? "bg-cyan/10 text-cyan" : p.status === "next" ? "bg-amber/10 text-amber" : "bg-white/5 text-dim"
                    )}
                  >
                    {p.status.toUpperCase()}
                  </span>
                  <span className="font-mono text-[10px] text-dim">· {p.duration}</span>
                </div>
                <h3 className="mt-5 font-display text-5xl font-medium tracking-[-0.03em] md:text-6xl">{p.title}</h3>
                <p className="mt-4 max-w-lg text-mute">{p.outcome}</p>

                <div className="mt-10 grid gap-3 sm:grid-cols-2">
                  {p.topics.map((t, i) => (
                    <motion.div key={t} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.06 }} className="flex items-center gap-3 rounded-xl border border-line bg-ink/50 px-4 py-3">
                      <span className="font-mono text-[10px] text-cyan">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-sm">{t}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-10">
                  <div className="mb-2 flex justify-between font-mono text-[10px] text-dim">
                    <span>PROGRESS</span>
                    <span>{p.progress}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-line">
                    <motion.div className="h-full rounded-full bg-gradient-to-r from-cyan to-violet" initial={{ width: 0 }} animate={{ width: `${p.progress}%` }} transition={{ duration: 1.2, ease }} />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function Rhythm() {
  return (
    <section className="section">
      <div className="shell grid gap-16 lg:grid-cols-[1fr_1.3fr] lg:items-end">
        <SectionHeading index="03" eyebrow="Weekly Rhythm" title="Six days of build. One of rest." highlight={["rest."]} desc="Every week closes with a mini project — a small, working artifact that proves the week's concepts." />
        <div className="panel p-6 md:p-8">
          <div className="flex h-64 items-end gap-3">
            {week.map((d, i) => (
              <div key={d.d} className="group flex h-full flex-1 flex-col items-center justify-end gap-3">
                <span className="font-mono text-[9px] text-dim opacity-0 transition group-hover:opacity-100">{Math.round(d.v * 100)}%</span>
                <motion.div
                  className={cn("relative w-full overflow-hidden rounded-lg", d.a === "Rest" ? "border border-dashed border-line-2" : "bg-gradient-to-t from-cyan/10 to-cyan/60")}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${d.v * 85}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 1.1, ease }}
                >
                  {d.a !== "Rest" && <div className="absolute inset-x-0 top-0 h-0.5 bg-cyan shadow-[0_0_12px_#5cf2ff]" />}
                </motion.div>
                <span className={cn("font-mono text-[11px]", d.a === "Rest" ? "text-amber" : "text-fg")}>{d.d}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-7 gap-3 border-t border-line pt-4">
            {week.map((d) => (
              <span key={d.d} className="text-center text-[10px] leading-tight text-dim">
                {d.a}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function LabView() {
  return (
    <>
      <PageHeader
        code="02"
        label="The Lab"
        title="The Lab."
        accent="Learn it first."
        desc="The engine room of Robotics Hub. A structured two-year curriculum — eight phases, a strict seven-step method and a weekly rhythm — that turns first principles into a working robot."
      >
        <div className="flex gap-8 font-mono text-xs text-mute">
          <div>
            <div className="font-display text-4xl text-fg">8</div>PHASES
          </div>
          <div>
            <div className="font-display text-4xl text-fg">7</div>STEP METHOD
          </div>
          <div>
            <div className="font-display text-4xl text-fg">104</div>WEEKS
          </div>
        </div>
      </PageHeader>
      <CurrentFocus />
      <Method />
      <Phases />
      <Rhythm />
    </>
  );
}
