"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { Corner, Reveal, Spotlight, StatusDot, Tilt } from "@/components/ui/motion";
import { Experiment, experimentCategories, experiments, ExpStatus, ExpViz } from "@/data/experiments";
import { cn } from "@/lib/utils";

const statusMeta: Record<ExpStatus, { color: string; label: string }> = {
  running: { color: "#5cf2ff", label: "RUNNING" },
  complete: { color: "#4dffb0", label: "COMPLETE" },
  queued: { color: "#8d96ad", label: "QUEUED" },
};

function Viz({ type, color }: { type: ExpViz; color: string }) {
  if (type === "wave")
    return (
      <svg viewBox="0 0 240 80" className="h-24 w-full">
        <path d="M0 40 H240" stroke="#1a2032" />
        <motion.path
          d="M0 40 Q 20 8 40 40 T 80 40 T 120 40 T 160 40 T 200 40 T 240 40"
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          animate={{ x: [0, -80] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
        />
      </svg>
    );
  if (type === "bars")
    return (
      <div className="flex h-24 items-end gap-1.5 px-2">
        {[35, 70, 50, 88, 60, 95, 42, 78, 55, 84, 48, 66].map((h, i) => (
          <motion.span
            key={i}
            className="flex-1 rounded-sm"
            style={{ background: color, opacity: 0.45 + (i % 3) * 0.2 }}
            animate={{ height: [`${h * 0.4}%`, `${h}%`, `${h * 0.5}%`] }}
            transition={{ duration: 1.6 + (i % 4) * 0.3, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>
    );
  if (type === "radar")
    return (
      <svg viewBox="0 0 200 90" className="h-24 w-full">
        <path d="M20 80 A80 80 0 0 1 180 80" fill="none" stroke="#1a2032" />
        <path d="M50 80 A50 50 0 0 1 150 80" fill="none" stroke="#1a2032" />
        <motion.line x1="100" y1="80" x2="100" y2="6" stroke={color} strokeWidth="1.5" animate={{ rotate: [-80, 80, -80] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} style={{ originX: "100px", originY: "80px" }} />
        <circle cx="135" cy="40" r="3" fill={color}>
          <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="72" cy="52" r="2.5" fill={color}>
          <animate attributeName="opacity" values="1;0;1" dur="2.6s" repeatCount="indefinite" />
        </circle>
      </svg>
    );
  if (type === "spike")
    return (
      <svg viewBox="0 0 240 80" className="h-24 w-full">
        <path d="M0 58 H240" stroke="#1a2032" />
        <path d="M0 58 H70 L78 10 L86 68 L94 34 L104 58 H240" fill="none" stroke={color} strokeWidth="1.5" />
        <circle r="3.5" fill="#fff">
          <animateMotion dur="2.4s" repeatCount="indefinite" path="M0 58 H70 L78 10 L86 68 L94 34 L104 58 H240" />
        </circle>
      </svg>
    );
  if (type === "pulse")
    return (
      <svg viewBox="0 0 240 80" className="h-24 w-full">
        <path d="M0 55 H20 V22 H55 V55 H90 V22 H125 V55 H160 V22 H195 V55 H240" fill="none" stroke={color} strokeWidth="1.5" className="flow-dash" />
      </svg>
    );
  // grid (vision bounding box)
  return (
    <div className="relative grid h-24 place-items-center bg-dots">
      <motion.div
        className="relative h-14 w-14 border"
        style={{ borderColor: color }}
        animate={{ x: [-18, 22, -6, -18], y: [-6, 6, -4, -6] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="absolute -top-4 left-0 font-mono text-[8px]" style={{ color }}>
          FACE 0.98
        </span>
      </motion.div>
    </div>
  );
}

export default function ExperimentsView() {
  const [cat, setCat] = useState<(typeof experimentCategories)[number]>("All");
  const [open, setOpen] = useState<Experiment | null>(null);
  const list = cat === "All" ? experiments : experiments.filter((e) => e.category === cat);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <PageHeader
        code="03"
        label="Experiments"
        title="Experiments."
        accent="Test everything."
        desc="Every circuit, sensor and algorithm starts as a hypothesis. Here we record the rig, the numbers and what broke along the way."
      >
        <div className="flex gap-8 font-mono text-xs text-mute">
          <div>
            <div className="font-display text-4xl text-mint">{experiments.filter((e) => e.status === "complete").length}</div>COMPLETE
          </div>
          <div>
            <div className="font-display text-4xl text-cyan">{experiments.filter((e) => e.status === "running").length}</div>RUNNING
          </div>
          <div>
            <div className="font-display text-4xl text-fg">{experiments.filter((e) => e.status === "queued").length}</div>QUEUED
          </div>
        </div>
      </PageHeader>

      <section className="pb-28">
        <div className="shell">
          {/* filters */}
          <Reveal className="mb-12 flex flex-wrap gap-2">
            {experimentCategories.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={cn("relative rounded-full px-5 py-2.5 text-sm transition-colors", cat === c ? "text-ink" : "border border-line text-mute hover:text-fg")}
              >
                {cat === c && <motion.span layoutId="exp-tab" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span className="relative">{c}</span>
              </button>
            ))}
          </Reveal>

          {/* grid */}
          <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((e) => {
                const st = statusMeta[e.status];
                return (
                  <motion.div
                    layout
                    key={e.id}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Tilt max={5}>
                      <Spotlight className="panel group cursor-pointer overflow-hidden p-6">
                        <div onClick={() => setOpen(e)} role="button" tabIndex={0} onKeyDown={(ev) => ev.key === "Enter" && setOpen(e)}>
                          <div className="flex items-center justify-between font-mono text-[10px]">
                            <span className="text-dim">{e.id}</span>
                            <span className="flex items-center gap-2" style={{ color: st.color }}>
                              {e.status === "running" && <StatusDot color={st.color} />}
                              {st.label}
                            </span>
                          </div>

                          <div className="relative my-5 overflow-hidden rounded-xl border border-line bg-ink/80 p-3">
                            <Corner className="h-2! w-2! opacity-40" />
                            <Viz type={e.viz} color={st.color} />
                          </div>

                          <div className="font-mono text-[10px] tracking-[0.2em] text-cyan">{e.category.toUpperCase()}</div>
                          <h3 className="mt-2 font-display text-xl tracking-tight group-hover:text-fg">{e.title}</h3>
                          <p className="mt-2 line-clamp-2 text-sm text-mute">{e.hypothesis}</p>

                          <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                            <div className="flex gap-1.5">
                              {e.tags.map((t) => (
                                <span key={t} className="rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-dim">
                                  {t}
                                </span>
                              ))}
                            </div>
                            <div className="text-right font-mono">
                              <span className="block text-[9px] text-dim">{e.metric.label}</span>
                              <span className="text-xs text-fg">{e.metric.value}</span>
                            </div>
                          </div>
                        </div>
                      </Spotlight>
                    </Tilt>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* modal */}
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[95] grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-ink/75 backdrop-blur-md" onClick={() => setOpen(null)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={open.title}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="panel relative w-full max-w-xl overflow-hidden p-8"
            >
              <button onClick={() => setOpen(null)} aria-label="Close" className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-line text-mute hover:text-fg">
                <X size={16} />
              </button>
              <div className="font-mono text-xs text-cyan">
                {open.id} · {open.category} · {open.date}
              </div>
              <h3 className="mt-3 font-display text-3xl tracking-tight">{open.title}</h3>
              <div className="my-6 rounded-xl border border-line bg-ink p-4">
                <Viz type={open.viz} color={statusMeta[open.status].color} />
              </div>
              <div className="font-mono text-[10px] tracking-[0.2em] text-dim">HYPOTHESIS</div>
              <p className="mt-2 text-mute">{open.hypothesis}</p>
              <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-line bg-ink/50 p-4 font-mono text-xs">
                <div>
                  <span className="block text-[9px] text-dim">STATUS</span>
                  <span style={{ color: statusMeta[open.status].color }}>{statusMeta[open.status].label}</span>
                </div>
                <div>
                  <span className="block text-[9px] text-dim">{open.metric.label.toUpperCase()}</span>
                  <span className="text-fg">{open.metric.value}</span>
                </div>
              </div>
              <p className="mt-6 font-mono text-[11px] text-dim">// full lab notebook, schematics & raw CSV logs will link here once wired to the repo.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
