"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useState } from "react";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { brandIcon } from "@/components/ui/BrandIcons";
import { Magnetic, Reveal, Spotlight, StatusDot } from "@/components/ui/motion";
import { site, socials } from "@/data/site";

export default function ConnectView() {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const copy = () => {
    navigator.clipboard?.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <PageHeader
        code="06"
        label="Connect"
        title="Open a"
        accent="channel."
        desc="Building something similar? Want to share feedback, suggest hardware, or collaborate? Drop a signal below or reach out anywhere on the network."
      >
        <div className="flex items-center gap-3 rounded-full border border-line-2 bg-panel px-5 py-3 font-mono text-xs text-fg">
          <StatusDot /> OPEN FOR COLLABS &amp; IDEAS
        </div>
      </PageHeader>

      <section className="pb-28">
        <div className="shell grid gap-10 lg:grid-cols-12">
          {/* Form */}
          <Reveal className="lg:col-span-7">
            <Spotlight className="panel p-8 md:p-10">
              <div className="mb-8 flex items-center justify-between font-mono text-[10px] tracking-[0.25em] text-dim">
                <span>DIRECT TRANSMISSION</span>
                <span className="text-cyan">ENCRYPTED · PLACEHOLDER</span>
              </div>

              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="ok"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-16 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                      className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mint/15 text-mint ring-1 ring-mint/40"
                    >
                      <Check size={28} />
                    </motion.div>
                    <h3 className="mt-6 font-display text-3xl">Signal received.</h3>
                    <p className="mt-2 text-mute">
                      Thanks, {name || "friend"} — backend hookup is next, so this is a design-preview confirmation.
                    </p>
                    <button
                      onClick={() => {
                        setSent(false);
                        setName("");
                        setEmail("");
                        setMsg("");
                      }}
                      className="mt-8 rounded-full border border-line-2 px-5 py-2.5 font-mono text-xs text-mute hover:border-cyan/50 hover:text-fg"
                    >
                      SEND ANOTHER
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={submit} className="space-y-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="relative">
                        <label className="pointer-events-none absolute left-4 top-2.5 font-mono text-[9px] tracking-[0.2em] text-dim">NAME</label>
                        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Ada Lovelace" className="field" />
                      </div>
                      <div className="relative">
                        <label className="pointer-events-none absolute left-4 top-2.5 font-mono text-[9px] tracking-[0.2em] text-dim">EMAIL</label>
                        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ada@analytical.engine" className="field" />
                      </div>
                    </div>
                    <div className="relative">
                      <label className="pointer-events-none absolute left-4 top-2.5 font-mono text-[9px] tracking-[0.2em] text-dim">MESSAGE</label>
                      <textarea required rows={5} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Tell me what you're building or thinking…" className="field resize-none" />
                    </div>
                    <Magnetic>
                      <button
                        type="submit"
                        className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-fg px-7 py-3.5 text-sm font-medium text-ink transition hover:shadow-[0_0_40px_rgba(92,242,255,0.45)]"
                      >
                        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-cyan to-violet transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0" />
                        <span className="relative">Transmit signal</span>
                        <Send size={14} className="relative transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </Magnetic>
                  </motion.form>
                )}
              </AnimatePresence>
            </Spotlight>
          </Reveal>

          {/* Channels */}
          <div className="space-y-4 lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="panel flex items-center justify-between p-6">
                <div>
                  <div className="font-mono text-[9px] tracking-[0.25em] text-dim">EMAIL</div>
                  <div className="mt-1 font-display text-lg">{site.email}</div>
                </div>
                <button
                  onClick={copy}
                  className="inline-flex items-center gap-2 rounded-full border border-line-2 px-4 py-2 font-mono text-[11px] text-mute transition hover:border-cyan/50 hover:text-fg"
                >
                  {copied ? <Check size={13} className="text-mint" /> : <Copy size={13} />}
                  {copied ? "COPIED" : "COPY"}
                </button>
              </div>
            </Reveal>

            <div className="space-y-2.5">
              {socials.map((s, i) => {
                const Icon = brandIcon[s.name];
                const disabled = s.url === "#";
                return (
                  <Reveal key={s.name} delay={0.14 + i * 0.05}>
                    {disabled ? (
                      <div className="panel flex items-center gap-4 px-6 py-4 opacity-60">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.04] text-dim">
                          <Icon size={17} />
                        </span>
                        <span className="flex-1">
                          <span className="block font-display text-lg leading-tight text-mute">{s.name}</span>
                          <span className="font-mono text-xs text-dim">{s.handle}</span>
                        </span>
                        <span className="rounded-full border border-amber/30 px-2.5 py-0.5 font-mono text-[9px] text-amber">SOON</span>
                      </div>
                    ) : (
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        className="panel group flex items-center gap-4 px-6 py-4 transition hover:-translate-y-0.5 hover:border-cyan/40"
                      >
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.04] text-mute transition group-hover:text-cyan">
                          <Icon size={17} />
                        </span>
                        <span className="flex-1">
                          <span className="block font-display text-lg leading-tight">{s.name}</span>
                          <span className="font-mono text-xs text-dim">{s.handle}</span>
                        </span>
                        <ArrowUpRight size={16} className="text-dim transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan" />
                      </a>
                    )}
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.4}>
              <div className="panel p-6 font-mono text-xs text-mute">
                <div className="text-[10px] tracking-[0.2em] text-dim">BUILDER</div>
                <div className="mt-2 text-fg">
                  {site.builder} · <span className="text-cyan">{site.handle}</span>
                </div>
                <div className="mt-1 text-dim">{site.role}</div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
