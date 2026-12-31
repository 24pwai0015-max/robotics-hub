"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Magnetic, Marquee } from "@/components/ui/motion";
import { brandIcon } from "@/components/ui/BrandIcons";
import { socials } from "@/data/site";

export default function FinalCTA() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["10%", "-30%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-30%", "10%"]);

  return (
    <section ref={ref} className="section overflow-hidden">
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(92,242,255,0.12),transparent_60%)]" />

      <motion.div style={{ x: x1 }} className="whitespace-nowrap font-display text-[clamp(4rem,14vw,13rem)] font-medium leading-[0.9] tracking-[-0.05em]">
        Follow the <span className="text-gradient italic font-light">build</span> · Follow the build
      </motion.div>
      <motion.div style={{ x: x2 }} className="whitespace-nowrap font-display text-[clamp(4rem,14vw,13rem)] font-medium leading-[0.9] tracking-[-0.05em] text-outline">
        From electrons to intelligence · From electrons
      </motion.div>

      <div className="shell relative mt-16 flex flex-col items-center gap-10 text-center">
        <p className="max-w-lg text-lg text-mute">Two years. One robot. Every step documented. Join the signal and watch RoboNova come alive.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Magnetic>
            <Button href="/connect">Open a channel</Button>
          </Magnetic>
          <Magnetic>
            <Button href="https://github.com/24pwai0015-max/robotics-hub" external variant="ghost">
              Star on GitHub
            </Button>
          </Magnetic>
        </div>
      </div>

      <div className="mt-20">
        <Marquee speed={35} reverse>
          {socials.map((s) => {
            const Icon = brandIcon[s.name];
            if (s.url === "#") {
              return (
                <span key={s.name} className="flex items-center gap-3 rounded-full border border-line/60 px-6 py-3 opacity-60">
                  <Icon size={18} className="text-dim" />
                  <span className="font-display text-lg text-mute">{s.name}</span>
                  <span className="font-mono text-xs text-dim">{s.handle}</span>
                  <span className="rounded-full border border-amber/30 px-2 py-0.5 font-mono text-[9px] text-amber">SOON</span>
                </span>
              );
            }
            return (
              <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-full border border-line px-6 py-3 transition hover:border-cyan/40">
                <Icon size={18} className="text-mute transition group-hover:text-cyan" />
                <span className="font-display text-lg">{s.name}</span>
                <span className="font-mono text-xs text-dim">{s.handle}</span>
              </a>
            );
          })}
        </Marquee>
      </div>
    </section>
  );
}
