"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Radio } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Corner, Magnetic, Scramble } from "@/components/ui/motion";
import { nav } from "@/data/site";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[82vh] items-center overflow-hidden pt-28 pb-20">
      <div className="absolute inset-0 bg-grid mask-radial opacity-60" />
      <div className="shell relative">
        <div className="panel scanline relative mx-auto max-w-3xl overflow-hidden p-8 text-center sm:p-14">
          <Corner />
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-rose/40 bg-rose/10 px-4 py-1.5 font-mono text-[10px] tracking-[0.25em] text-rose">
            <Radio size={12} className="animate-pulse" />
            <Scramble text="ERR 404 · TELEMETRY SIGNAL LOST" />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(5rem,18vw,11rem)] font-semibold leading-[0.88] tracking-[-0.06em] text-gradient"
          >
            404
          </motion.div>

          <h1 className="mt-4 font-display text-2xl sm:text-3xl">Sector not mapped yet.</h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-mute">
            This coordinate doesn&apos;t exist inside HUB.OS — jump back to Mission Control or pick an active module below.
          </p>

          <div className="mt-8 flex justify-center">
            <Magnetic>
              <Button href="/">Return to Hub</Button>
            </Magnetic>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-2 border-t border-line pt-6">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-line px-3.5 py-1.5 font-mono text-[11px] text-mute transition hover:border-cyan/50 hover:text-fg"
              >
                <span className="mr-1.5 text-cyan">{item.code}</span>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
