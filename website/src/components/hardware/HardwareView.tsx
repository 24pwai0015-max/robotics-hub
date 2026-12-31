"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import PageHeader from "@/components/layout/PageHeader";
import { Counter, Reveal, SectionHeading, Spotlight } from "@/components/ui/motion";
import { categoryMeta, Hardware, hardware, hwCategories, HwCategory } from "@/data/hardware";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const HardwareViewer3D = dynamic(() => import("./HardwareViewer3D"), {
  ssr: false,
  loading: () => (
    <div className="panel grid aspect-[4/3] min-h-[420px] place-items-center font-mono text-xs text-dim">
      INITIALIZING 3D CAD ASSEMBLY…
    </div>
  ),
});

const statusBadge = {
  owned: { label: "OWNED", cls: "text-mint border-mint/30 bg-mint/10" },
  ordered: { label: "ORDERED", cls: "text-amber border-amber/30 bg-amber/10" },
  planned: { label: "PLANNED", cls: "text-mute border-line-2 bg-white/[0.03]" },
};

export default function HardwareView() {
  const [active, setActive] = useState<Hardware>(hardware[0]);
  const [focus, setFocus] = useState<"All" | HwCategory>("All");
  const [cat, setCat] = useState<"All" | HwCategory>("All");

  const spent = hardware.filter((h) => h.status !== "planned").reduce((a, b) => a + b.cost, 0);
  const totalEst = hardware.reduce((a, b) => a + b.cost, 0);
  const list = cat === "All" ? hardware : hardware.filter((h) => h.category === cat);

  const selectCategoryFrom3D = (c: HwCategory) => {
    setFocus(c);
    const first = hardware.find((h) => h.category === c);
    if (first) setActive(first);
  };

  const selectPart = (h: Hardware) => {
    setActive(h);
    setFocus(h.category);
  };

  return (
    <>
      <PageHeader
        code="04"
        label="Hardware"
        title="Hardware."
        accent="Silicon & steel."
        desc="Explore the interactive 3D exploded RoboNova assembly — drag to orbit, separate subsystems, and inspect every component tracked against our $500 self-funded budget."
      >
        <div className="panel flex items-center gap-8 px-6 py-4 font-mono text-xs">
          <div>
            <div className="text-[9px] tracking-[0.2em] text-dim">EST. BOM</div>
            <div className="font-display text-3xl text-fg">
              <Counter to={totalEst} prefix="$" />
            </div>
          </div>
          <div className="h-10 w-px bg-line" />
          <div>
            <div className="text-[9px] tracking-[0.2em] text-dim">CEILING</div>
            <div className="font-display text-3xl text-cyan">${site.budget}</div>
          </div>
        </div>
      </PageHeader>

      {/* Interactive 3D Exploded Viewer + Inspector */}
      <section className="pb-20">
        <div className="shell grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <HardwareViewer3D
              focus={focus}
              activeName={active.name}
              activeCategory={active.category}
              onSelectCategory={selectCategoryFrom3D}
              onFocusChange={setFocus}
            />
          </div>
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="panel p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.2em]" style={{ color: categoryMeta[active.category].color }}>
                    {active.category.toUpperCase()} SUBSYSTEM
                  </span>
                  <span className={cn("rounded-full border px-2.5 py-0.5 font-mono text-[9px]", statusBadge[active.status].cls)}>{statusBadge[active.status].label}</span>
                </div>
                <h3 className="mt-4 font-display text-4xl tracking-tight">{active.name}</h3>
                <p className="mt-2 text-mute">{active.role}</p>

                <div className="mt-6 grid grid-cols-3 gap-2">
                  {active.specs.map((s) => (
                    <div key={s} className="rounded-xl border border-line bg-ink/60 px-3 py-2.5 text-center font-mono text-[11px] text-fg">
                      {s}
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex items-baseline justify-between border-t border-line pt-5">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-dim">UNIT ESTIMATE</span>
                  <span className="font-display text-3xl">${active.cost}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Budget bar */}
            <div className="panel mt-4 p-6">
              <div className="flex justify-between font-mono text-[10px] text-dim">
                <span>BUDGET ALLOCATION</span>
                <span className="text-fg">
                  ${spent} acquired · ${totalEst} planned / ${site.budget}
                </span>
              </div>
              <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-line">
                <motion.div className="bg-mint" initial={{ width: 0 }} whileInView={{ width: `${(spent / site.budget) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
                <motion.div className="bg-cyan/40" initial={{ width: 0 }} whileInView={{ width: `${((totalEst - spent) / site.budget) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.2 }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full BOM */}
      <section className="section pt-8!">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading index="01" eyebrow="Bill of Materials" title="Every part in the stack." highlight={["stack."]} />
            <div className="flex flex-wrap gap-2">
              {(["All", ...hwCategories] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={cn("relative rounded-full px-4 py-2 text-xs transition-colors", cat === c ? "text-ink" : "border border-line text-mute hover:text-fg")}
                >
                  {cat === c && <motion.span layoutId="hw-tab" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                  <span className="relative">{c}</span>
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((h) => {
                const meta = categoryMeta[h.category];
                return (
                  <motion.div layout key={h.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}>
                    <Spotlight className={cn("panel h-full cursor-pointer p-6 transition", active.id === h.id && "border-cyan/60!")}>
                      <div onClick={() => selectPart(h)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && selectPart(h)}>
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-2 font-mono text-[10px]" style={{ color: meta.color }}>
                            <span className="h-1.5 w-1.5 rounded-full" style={{ background: meta.color }} />
                            {h.category.toUpperCase()}
                          </span>
                          <span className={cn("rounded-full border px-2 py-0.5 font-mono text-[9px]", statusBadge[h.status].cls)}>{statusBadge[h.status].label}</span>
                        </div>
                        <div className="mt-4 flex items-baseline justify-between gap-2">
                          <h4 className="font-display text-xl tracking-tight">{h.name}</h4>
                          <span className="font-mono text-sm text-mute">${h.cost}</span>
                        </div>
                        <p className="mt-1.5 text-sm text-mute">{h.role}</p>
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {h.specs.map((s) => (
                            <span key={s} className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[10px] text-dim">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Spotlight>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* Power architecture banner */}
          <Reveal className="mt-16">
            <div className="panel grid gap-6 p-8 md:grid-cols-3">
              {[
                { v: "12V", k: "Motor Rail", d: "High-current inductive path with flyback diodes & bulk decoupling.", c: "#ffb547" },
                { v: "5V", k: "Logic Rail", d: "Isolated buck-regulated domain for Raspberry Pi & Arduino.", c: "#5cf2ff" },
                { v: "3.3V", k: "Sensor Rail", d: "Low-noise regulated supply over an uninterrupted Common GND.", c: "#4dffb0" },
              ].map((r) => (
                <div key={r.v} className="border-l-2 pl-5" style={{ borderColor: r.c }}>
                  <div className="font-display text-4xl font-medium" style={{ color: r.c }}>
                    {r.v}
                  </div>
                  <div className="mt-1 text-fg">{r.k}</div>
                  <p className="mt-1 text-sm text-mute">{r.d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
