"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useState } from "react";
import { Command, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import ThemeSwitcher from "@/components/layout/ThemeSwitcher";
import { futureNav, nav, site } from "@/data/site";
import { cn } from "@/lib/utils";

export function openPalette() {
  window.dispatchEvent(new Event("hub:palette"));
}

export default function Navbar() {
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 220 && !open);
    setScrolled(y > 20);
  });

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {/* scroll progress */}
      <motion.div style={{ scaleX: progress }} className="fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-cyan via-violet to-amber" />

      <motion.header
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-[60] pt-4"
      >
        <div className="shell">
          <nav
            className={cn(
              "flex items-center justify-between gap-2 rounded-full pl-3 pr-2 py-2 transition-all duration-500",
              scrolled ? "glass shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]" : "border border-transparent"
            )}
          >
            <Link href="/" className="flex shrink-0 items-center gap-3 group" onClick={() => setOpen(false)}>
              <Logo />
              <div className="leading-none">
                <div className="font-display text-[15px] font-semibold tracking-tight">
                  Robotics<span className="text-cyan">Hub</span>
                </div>
                <div className="mt-1 font-mono text-[9px] tracking-[0.2em] text-dim">OPEN R&amp;D LAB</div>
              </div>
            </Link>

            <ul className="hidden lg:flex items-center gap-0.5" onMouseLeave={() => setHover(null)}>
              {nav.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href} className="relative" onMouseEnter={() => setHover(item.href)}>
                    <Link
                      href={item.href}
                      className={cn(
                        "relative z-10 flex items-center gap-1.5 px-3.5 py-2 text-[13px] transition-colors duration-300",
                        active ? "text-ink font-medium" : "text-mute hover:text-fg"
                      )}
                    >
                      <span className={cn("font-mono text-[9px]", active ? "text-ink/60" : "text-dim")}>{item.code}</span>
                      {item.label}
                    </Link>
                    {active && <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                    {hover === item.href && !active && (
                      <motion.span layoutId="nav-hover" className="absolute inset-0 rounded-full bg-white/[0.06]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="flex shrink-0 items-center gap-2">
              <ThemeSwitcher className="hidden sm:inline-flex" />
              <button
                onClick={openPalette}
                className="hidden md:flex items-center gap-2.5 rounded-full border border-line-2 bg-white/[0.03] pl-3.5 pr-2 py-1.5 text-xs text-mute transition hover:border-cyan/40 hover:text-fg"
              >
                <Command size={13} />
                <span className="hidden xl:inline">Search</span>
                <kbd className="rounded-full border border-line-2 bg-white/[0.07] px-2 py-0.5 font-mono text-[10px] text-mute">Ctrl K</kbd>
              </button>
              <button
                aria-label="Menu"
                onClick={() => setOpen((o) => !o)}
                className="lg:hidden grid h-10 w-10 place-items-center rounded-full bg-fg text-ink"
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 95% 4%)" }}
            animate={{ clipPath: "circle(150% at 95% 4%)" }}
            exit={{ clipPath: "circle(0% at 95% 4%)" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[55] overflow-y-auto bg-ink-2 lg:hidden"
          >
            <div className="absolute inset-0 bg-grid mask-radial opacity-60" />
            <div className="shell relative flex min-h-full flex-col justify-center gap-1.5 py-24">
              {nav.map((item, i) => (
                <motion.div key={item.href} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
                  <Link href={item.href} onClick={() => setOpen(false)} className="group flex items-baseline gap-4 py-1.5">
                    <span className="font-mono text-xs text-cyan">{item.code}</span>
                    <span className={cn("font-display text-4xl font-medium tracking-tight transition-colors sm:text-5xl", isActive(item.href) ? "text-fg" : "text-mute group-hover:text-fg")}>
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-8 border-t border-line pt-6">
                <div className="eyebrow mb-3 text-dim!">Visual Mode</div>
                <ThemeSwitcher showLabels />
                <div className="eyebrow mt-6 mb-3 text-dim!">Coming soon</div>
                <div className="flex flex-wrap gap-2">
                  {futureNav.map((f) => (
                    <span key={f.label} className="rounded-full border border-line px-3 py-1.5 text-xs text-mute">
                      {f.label}
                    </span>
                  ))}
                </div>
                <p className="mt-8 font-mono text-[11px] text-dim">
                  {site.name} · {site.handle}
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
