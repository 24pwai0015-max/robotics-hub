"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, CornerDownLeft, Search } from "lucide-react";
import { futureNav, nav, socials } from "@/data/site";
import { HubTheme, setTheme, THEMES } from "@/lib/theme";
import { cn } from "@/lib/utils";

type Item = {
  label: string;
  desc: string;
  href?: string;
  themeId?: HubTheme;
  swatch?: string;
  group: string;
  soon?: boolean;
  external?: boolean;
  code: string;
};

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: Item[] = useMemo(
    () => [
      ...nav.map((n) => ({ ...n, group: "Navigate" })),
      ...THEMES.map((t, i) => ({
        label: `Theme: ${t.label}`,
        desc: t.desc,
        themeId: t.id,
        swatch: t.primary,
        group: "Visual Mode",
        code: `T${i + 1}`,
      })),
      ...futureNav.map((n) => ({ ...n, group: "Coming soon" })),
      ...socials.map((s, i) => ({
        label: s.name,
        desc: s.handle,
        href: s.url,
        group: "Social",
        external: s.url !== "#",
        soon: s.url === "#",
        code: `S${i + 1}`,
      })),
    ],
    []
  );

  const filtered = items.filter((i) => (i.label + " " + i.desc).toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("hub:palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hub:palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setIdx(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const go = (item?: Item) => {
    if (!item || item.soon) return;
    setOpen(false);
    if (item.themeId) {
      setTheme(item.themeId);
      return;
    }
    if (!item.href) return;
    if (item.external) window.open(item.href, "_blank");
    else router.push(item.href);
  };

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[14vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink/70 backdrop-blur-md" onClick={() => setOpen(false)} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="panel relative w-full max-w-xl overflow-hidden shadow-[0_40px_120px_-20px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-center gap-3 border-b border-line px-5 py-4">
              <Search size={16} className="text-cyan" />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setIdx(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setIdx((i) => Math.min(i + 1, filtered.length - 1));
                  }
                  if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setIdx((i) => Math.max(i - 1, 0));
                  }
                  if (e.key === "Enter") go(filtered[idx]);
                }}
                placeholder="Jump to a module, simulation, theme, channel…"
                className="flex-1 bg-transparent text-sm text-fg placeholder:text-dim outline-none"
              />
              <kbd className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-dim">ESC</kbd>
            </div>
            <div className="max-h-[52vh] overflow-y-auto p-2">
              {filtered.length === 0 && <div className="px-4 py-10 text-center font-mono text-xs text-dim">NO SIGNAL — try another query</div>}
              {filtered.map((item, i) => {
                const header = item.group !== lastGroup;
                lastGroup = item.group;
                return (
                  <div key={item.group + item.label}>
                    {header && <div className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-dim">{item.group}</div>}
                    <button
                      onMouseEnter={() => setIdx(i)}
                      onClick={() => go(item)}
                      className={cn(
                        "relative flex w-full items-center gap-4 rounded-xl px-3 py-3 text-left transition-colors",
                        item.soon ? "cursor-not-allowed opacity-50" : ""
                      )}
                    >
                      {idx === i && <motion.span layoutId="palette-hl" className="absolute inset-0 rounded-xl bg-white/[0.05] ring-1 ring-cyan/25" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
                      <span className="relative flex w-6 items-center justify-center font-mono text-[10px] text-cyan">
                        {item.swatch ? <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.swatch, boxShadow: `0 0 8px ${item.swatch}` }} /> : item.code}
                      </span>
                      <span className="relative flex-1">
                        <span className="block text-sm text-fg">{item.label}</span>
                        <span className="block text-xs text-dim">{item.desc}</span>
                      </span>
                      {item.soon ? (
                        <span className="relative rounded-full border border-amber/30 px-2 py-0.5 font-mono text-[9px] text-amber">SOON</span>
                      ) : idx === i ? (
                        <CornerDownLeft size={14} className="relative text-mute" />
                      ) : (
                        <ArrowRight size={14} className="relative text-dim" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between border-t border-line px-5 py-3 font-mono text-[10px] text-dim">
              <span>↑↓ navigate · ↵ apply</span>
              <span>HUB.OS command line</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
