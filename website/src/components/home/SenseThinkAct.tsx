"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Brain, Eye, Zap } from "lucide-react";
import { SectionHeading } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

const STAGES = [
  {
    k: "SENSE",
    icon: Eye,
    color: "#5cf2ff",
    title: "Perceive the world",
    body: "Camera, microphone, ultrasonic and IMU turn the physical world into data RoboNova can reason about.",
    io: ["Pi Camera v3", "Mic array", "HC-SR04", "MPU-6050"],
  },
  {
    k: "THINK",
    icon: Brain,
    color: "#8f7dff",
    title: "Decide what to do",
    body: "Raspberry Pi runs vision models, an LLM planner and persistent memory to choose the next action.",
    io: ["Vision models", "LLM planner", "Memory", "ROS2 graph"],
  },
  {
    k: "ACT",
    icon: Zap,
    color: "#ffb547",
    title: "Change the world",
    body: "Arduino drives the motors and servos in real time while the speaker gives RoboNova a voice.",
    io: ["DC motors", "Servos", "Speaker", "LEDs"],
  },
];

export default function SenseThinkAct() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActive((a) => (a + 1) % 3), 3200);
    return () => clearInterval(id);
  }, [paused]);

  const S = STAGES[active];
  // node positions on a circle (top, bottom-right, bottom-left)
  const pts = [0, 1, 2].map((i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 3;
    return { x: 200 + Math.cos(a) * 140, y: 200 + Math.sin(a) * 140 };
  });

  return (
    <section className="section">
      <div className="shell grid items-center gap-16 lg:grid-cols-2" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div>
          <SectionHeading
            index="03"
            eyebrow="The Autonomy Loop"
            title="Sense. Think. Act. Repeat — forever."
            highlight={["Think."]}
            desc="Every robot ever built runs some version of this loop. RoboNova's is designed so each stage can be upgraded independently."
          />

          <div className="mt-12 flex gap-2">
            {STAGES.map((s, i) => (
              <button
                key={s.k}
                onClick={() => setActive(i)}
                className={cn("relative rounded-full px-5 py-2.5 font-mono text-xs tracking-[0.2em] transition-colors", active === i ? "text-ink" : "text-mute hover:text-fg")}
              >
                {active === i && <motion.span layoutId="stage-pill" className="absolute inset-0 rounded-full" style={{ background: s.color }} transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                <span className="relative">{s.k}</span>
              </button>
            ))}
          </div>

          <div className="relative mt-8 min-h-[200px]">
            <AnimatePresence mode="wait">
              <motion.div key={S.k} initial={{ opacity: 0, y: 16, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10, filter: "blur(6px)" }} transition={{ duration: 0.5 }}>
                <h3 className="font-display text-3xl tracking-tight">{S.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-mute">{S.body}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {S.io.map((x, i) => (
                    <motion.span key={x} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 + i * 0.06 }} className="rounded-full border px-3 py-1.5 font-mono text-[11px]" style={{ borderColor: `${S.color}40`, color: S.color }}>
                      {x}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[520px]">
          <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(92,242,255,0.10),transparent_65%)]" />
          <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible">
            <circle cx="200" cy="200" r="140" fill="none" stroke="#1a2032" strokeWidth="1" />
            <motion.circle
              cx="200"
              cy="200"
              r="140"
              fill="none"
              stroke={S.color}
              strokeWidth="1.5"
              strokeDasharray="2 10"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              style={{ originX: "200px", originY: "200px" }}
            />
            <circle cx="200" cy="200" r="175" fill="none" stroke="#1a2032" strokeDasharray="1 6" />
            {/* comet traveling the loop */}
            <motion.g animate={{ rotate: 360 }} transition={{ duration: 9.6, repeat: Infinity, ease: "linear" }} style={{ originX: "200px", originY: "200px" }}>
              <circle cx="200" cy="60" r="4" fill="#fff" />
              <circle cx="200" cy="60" r="12" fill="#5cf2ff" opacity=".25" />
            </motion.g>

            {/* center */}
            <circle cx="200" cy="200" r="54" fill="#0a0d17" stroke="#262e45" />
            <AnimatePresence mode="wait">
              <motion.text key={S.k} x="200" y="206" textAnchor="middle" fontSize="16" fill={S.color} className="font-mono" letterSpacing="3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                {S.k}
              </motion.text>
            </AnimatePresence>

            {pts.map((p, i) => {
              const s = STAGES[i];
              const on = i === active;
              return (
                <g key={s.k} onClick={() => setActive(i)} style={{ cursor: "pointer" }}>
                  <line x1="200" y1="200" x2={p.x} y2={p.y} stroke={on ? s.color : "#1a2032"} strokeWidth="1" className={on ? "flow-dash" : ""} />
                  {on && (
                    <motion.circle cx={p.x} cy={p.y} r="44" fill="none" stroke={s.color} initial={{ scale: 0.6, opacity: 0.8 }} animate={{ scale: 1.4, opacity: 0 }} transition={{ duration: 1.6, repeat: Infinity }} style={{ originX: `${p.x}px`, originY: `${p.y}px` }} />
                  )}
                  <motion.circle cx={p.x} cy={p.y} r="34" fill="#070912" stroke={on ? s.color : "#262e45"} strokeWidth={on ? 1.5 : 1} animate={{ scale: on ? 1.08 : 1 }} style={{ originX: `${p.x}px`, originY: `${p.y}px` }} />
                  <foreignObject x={p.x - 12} y={p.y - 12} width="24" height="24">
                    <s.icon size={24} color={on ? s.color : "#586079"} />
                  </foreignObject>
                  <text x={p.x} y={p.y + 54} textAnchor="middle" fontSize="9" letterSpacing="2.5" fill={on ? "#e9edf7" : "#586079"} className="font-mono">
                    {s.k}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
