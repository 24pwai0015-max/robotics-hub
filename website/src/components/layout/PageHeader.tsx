"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { Scramble } from "@/components/ui/motion";

/** Shared hero header for inner pages. */
export default function PageHeader({
  code,
  label,
  title,
  accent,
  desc,
  children,
}: {
  code: string;
  label: string;
  title: string;
  accent: string;
  desc: string;
  children?: ReactNode;
}) {
  const ease = [0.16, 1, 0.3, 1] as const;
  return (
    <section className="relative overflow-hidden pt-40 pb-20 md:pt-48">
      <div className="absolute inset-0 bg-grid mask-radial opacity-70" />
      <motion.div
        className="absolute -top-40 right-[-10%] h-[600px] w-[600px] rounded-full bg-violet/20 blur-[140px]"
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 9, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-20 left-[-10%] h-[400px] w-[400px] rounded-full bg-cyan/10 blur-[120px]"
        animate={{ scale: [1.1, 1, 1.1] }}
        transition={{ duration: 11, repeat: Infinity }}
      />

      <div className="shell relative">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="mb-10 flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-dim">
          <span className="text-cyan">{code}</span>
          <span className="h-px w-10 bg-line-2" />
          <Scramble text={label.toUpperCase()} className="text-mute" />
        </motion.div>

        <h1 className="font-display text-[clamp(3.2rem,11vw,10rem)] font-medium leading-[0.88] tracking-[-0.055em]">
          <span className="block overflow-hidden pb-2">
            <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.1, ease }}>
              {title}
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-3">
            <motion.span className="block text-gradient italic font-light" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.1, ease }}>
              {accent}
            </motion.span>
          </span>
        </h1>

        <div className="mt-10 grid gap-10 md:grid-cols-12 md:items-end">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.35, ease }} className="md:col-span-6 text-lg leading-relaxed text-mute">
            {desc}
          </motion.p>
          {children && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.5, ease }} className="md:col-span-6 md:justify-self-end">
              {children}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
