"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Cpu, FlaskConical, Radar, Radio } from "lucide-react";
import { ReactNode } from "react";
import { Reveal, SectionHeading, Spotlight } from "@/components/ui/motion";
import { cn } from "@/lib/utils";

function Card({ href, code, title, desc, icon, className, children }: { href: string; code: string; title: string; desc: string; icon: ReactNode; className?: string; children?: ReactNode }) {
  return (
    <Link href={href} className={cn("group block h-full", className)}>
      <Spotlight className="panel relative flex h-full flex-col overflow-hidden p-7 transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-start justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-line-2 bg-white/[0.03] text-cyan">{icon}</span>
          <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-dim">
            {code}
            <span className="grid h-8 w-8 place-items-center rounded-full border border-line-2 text-mute transition-all duration-500 group-hover:rotate-45 group-hover:border-cyan group-hover:bg-cyan group-hover:text-ink">
              <ArrowUpRight size={14} />
            </span>
          </span>
        </div>
        <div className="relative flex-1">{children}</div>
        <div className="mt-6">
          <h3 className="font-display text-2xl tracking-tight">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-mute">{desc}</p>
        </div>
      </Spotlight>
    </Link>
  );
}

/* --- mini visuals --- */
function LabVisual() {
  return (
    <div className="mt-8 flex h-full min-h-[180px] items-end gap-2">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-2">
          <motion.div
            className={cn("w-full rounded-md", i === 0 ? "bg-gradient-to-t from-cyan/30 to-cyan" : "bg-line-2/70")}
            initial={{ height: 0 }}
            whileInView={{ height: i === 0 ? 150 : 30 + i * 14 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          />
          <span className={cn("font-mono text-[9px]", i === 0 ? "text-cyan" : "text-dim")}>P{i}</span>
        </div>
      ))}
    </div>
  );
}

function ExpVisual() {
  return (
    <svg viewBox="0 0 300 100" className="mt-8 h-24 w-full">
      <path d="M0 50 H300" stroke="var(--color-line)" />
      <motion.path
        d="M0 50 Q 15 10 30 50 T 60 50 T 90 50 T 120 50 Q 135 -10 150 50 T 180 50 T 210 50 T 240 50 T 270 50 T 300 50"
        stroke="var(--color-cyan)"
        strokeWidth="1.5"
        fill="none"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      <circle r="3" fill="#fff">
        <animateMotion dur="3s" repeatCount="indefinite" path="M0 50 Q 15 10 30 50 T 60 50 T 90 50 T 120 50 Q 135 -10 150 50 T 180 50 T 210 50 T 240 50 T 270 50 T 300 50" />
      </circle>
    </svg>
  );
}

function HwVisual() {
  return (
    <div className="relative mt-8 grid h-28 place-items-center">
      <motion.div className="absolute h-24 w-24 rounded-2xl border border-cyan/35" animate={{ rotate: 360 }} transition={{ duration: 16, repeat: Infinity, ease: "linear" }} />
      <motion.div className="absolute h-16 w-16 rounded-xl border border-violet/45" animate={{ rotate: -360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} />
      <Cpu className="text-cyan" size={26} />
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="absolute h-px w-10 bg-gradient-to-r from-cyan/60 to-transparent" style={{ transform: `rotate(${i * 90}deg) translateX(70px)` }} />
      ))}
    </div>
  );
}

function SimVisual() {
  return (
    <div className="relative mt-8 grid h-28 place-items-center">
      <svg viewBox="0 0 220 96" className="h-24 w-full">
        <path d="M25 86 A85 85 0 0 1 195 86" fill="none" stroke="var(--color-line-2)" />
        <path d="M60 86 A50 50 0 0 1 160 86" fill="none" stroke="var(--color-line)" />
        <motion.line
          x1="110"
          y1="86"
          x2="110"
          y2="8"
          stroke="var(--color-cyan)"
          strokeWidth="1.8"
          animate={{ rotate: [-72, 72, -72] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "110px", originY: "86px" }}
        />
        <circle cx="145" cy="40" r="3.5" fill="var(--color-amber)">
          <animate attributeName="opacity" values="0.2;1;0.2" dur="1.8s" repeatCount="indefinite" />
        </circle>
        <circle cx="76" cy="52" r="3" fill="var(--color-cyan)">
          <animate attributeName="opacity" values="1;0.2;1" dur="2.2s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}

function ConnectVisual() {
  return (
    <div className="relative mt-8 grid h-28 place-items-center">
      {[0, 1, 2].map((i) => (
        <motion.span key={i} className="absolute h-12 w-12 rounded-full border border-cyan/50" animate={{ scale: [1, 3], opacity: [0.7, 0] }} transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.8 }} />
      ))}
      <span className="relative grid h-12 w-12 place-items-center rounded-full bg-cyan text-ink">
        <Radio size={18} />
      </span>
    </div>
  );
}

export default function ModulesBento() {
  return (
    <section className="section">
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading index="04" eyebrow="Explore the Hub" title="Five modules. One evolving machine." highlight={["One"]} />
          <Reveal>
            <p className="max-w-xs font-mono text-xs leading-relaxed text-dim">// every module grows as RoboNova grows. Content shown is design-phase placeholder.</p>
          </Reveal>
        </div>

        <div className="mt-16 grid auto-rows-[minmax(280px,auto)] gap-4 md:grid-cols-6">
          <Reveal className="md:col-span-3 md:row-span-2">
            <Card href="/lab" code="02" title="The Lab" desc="Eight phases, a disciplined 7-step method and a weekly rhythm — the curriculum behind every build." icon={<BookOpen size={18} />}>
              <LabVisual />
            </Card>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-3">
            <Card href="/experiments" code="03" title="Experiments" desc="Hypotheses, rigs and results — every test that moved the robot forward." icon={<FlaskConical size={18} />}>
              <ExpVisual />
            </Card>
          </Reveal>
          <Reveal delay={0.12} className="md:col-span-3">
            <Card href="/hardware" code="04" title="Hardware" desc="Interactive 3D exploded RoboNova assembly, specs & $500 BOM." icon={<Cpu size={18} />}>
              <HwVisual />
            </Card>
          </Reveal>
          <Reveal delay={0.16} className="md:col-span-3">
            <Card href="/simulations" code="05" title="Simulations" desc="Playable motor-stall oscilloscope, PWM servo rig & autonomous obstacle radar." icon={<Radar size={18} />}>
              <SimVisual />
            </Card>
          </Reveal>
          <Reveal delay={0.2} className="md:col-span-3">
            <Card href="/connect" code="06" title="Connect" desc="Collaborate, give feedback, or follow the build across channels." icon={<Radio size={18} />}>
              <ConnectVisual />
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
