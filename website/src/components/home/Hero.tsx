"use client";

import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Magnetic, Scramble, StatusDot } from "@/components/ui/motion";
import { currentFocus } from "@/data/lab";
import { pad } from "@/lib/utils";

const HeroCore = dynamic(() => import("./HeroCore"), { ssr: false });

const ease = [0.16, 1, 0.3, 1] as const;

function Uptime() {
  const [s, setS] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setS((x) => x + 1), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span>
      {pad(Math.floor(s / 3600))}:{pad(Math.floor((s % 3600) / 60))}:{pad(s % 60)}
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const yCore = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const line1 = ["Building", "a", "robot"];
  const line2 = ["that", "thinks."];

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden">
      {/* backdrop */}
      <div className="absolute inset-0 bg-grid mask-radial opacity-60" />
      <div
        className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--color-violet) 18%, transparent), transparent 60%)" }}
      />

      {/* 3D core */}
      <motion.div style={{ y: yCore, scale, opacity: fade }} className="absolute inset-0 lg:left-[30%]">
        <HeroCore />
      </motion.div>

      <motion.div style={{ y: yText, opacity: fade }} className="shell relative z-10 flex min-h-[100svh] flex-col justify-center pt-28 pb-40">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8, ease }} className="mb-8 inline-flex w-fit items-center gap-3 rounded-full border border-line-2 bg-white/[0.02] py-1.5 pl-2 pr-4 backdrop-blur">
          <span className="rounded-full bg-cyan/10 px-2 py-0.5 font-mono text-[10px] text-cyan">v0.1</span>
          <span className="font-mono text-[11px] tracking-wider text-mute">
            <Scramble text="OPEN R&D LAB · EST. 2026 · PHASE 0" />
          </span>
        </motion.div>

        <h1 className="font-display text-[clamp(3rem,9.2vw,8.6rem)] font-medium leading-[0.92] tracking-[-0.05em]">
          <span className="block">
            {line1.map((w, i) => (
              <span key={w} className="inline-block overflow-hidden pb-2 align-bottom">
                <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.45 + i * 0.08, duration: 1.1, ease }}>
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
          </span>
          <span className="block">
            {line2.map((w, i) => (
              <span key={w} className="inline-block overflow-hidden pb-3 align-bottom">
                <motion.span
                  className={i === 1 ? "inline-block text-gradient italic font-light" : "inline-block"}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.7 + i * 0.08, duration: 1.1, ease }}
                >
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 1, ease }} className="mt-8 max-w-xl text-lg leading-relaxed text-mute">
          <span className="text-fg">Robotics Hub</span> is an open engineering lab documenting the two-year build of{" "}
          <span className="text-cyan">RoboNova</span> — an LLM-powered brain inside a sensor-equipped body. Every circuit, line of code and failure, in the open.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1, ease }} className="mt-10 flex flex-wrap items-center gap-4">
          <Magnetic>
            <Button href="/lab">Enter the Lab</Button>
          </Magnetic>
          <Magnetic>
            <Button href="/experiments" variant="ghost">
              View experiments
            </Button>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* HUD strip */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }} className="absolute inset-x-0 bottom-0 z-10">
        <div className="shell">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-t-2xl border border-b-0 border-line bg-line md:grid-cols-4">
            {[
              { k: "STATUS", v: <span className="flex items-center gap-2"><StatusDot /> Building</span> },
              { k: "CURRENT", v: `${currentFocus.phase} · ${currentFocus.week}` },
              { k: "FOCUS", v: "Power Architecture" },
              { k: "SESSION UPTIME", v: <Uptime /> },
            ].map((c) => (
              <div key={c.k} className="scanline bg-ink/80 px-5 py-4 backdrop-blur">
                <div className="font-mono text-[9px] tracking-[0.25em] text-dim">{c.k}</div>
                <div className="mt-1.5 font-mono text-[13px] text-fg">{c.v}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-28 right-6 z-10 hidden md:flex flex-col items-center gap-3 font-mono text-[9px] tracking-[0.3em] text-dim [writing-mode:vertical-rl]"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      >
        SCROLL <ArrowDown size={12} className="text-cyan" />
      </motion.div>
    </section>
  );
}
