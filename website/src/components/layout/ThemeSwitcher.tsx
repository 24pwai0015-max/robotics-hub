"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { getTheme, HubTheme, setTheme, THEMES } from "@/lib/theme";
import { cn } from "@/lib/utils";

export default function ThemeSwitcher({ showLabels = false, className }: { showLabels?: boolean; className?: string }) {
  const [current, setCurrent] = useState<HubTheme>("plasma");

  useEffect(() => {
    setCurrent(getTheme());
    const onTheme = (e: Event) => {
      const detail = (e as CustomEvent<HubTheme>).detail;
      setCurrent(detail ?? getTheme());
    };
    window.addEventListener("hub:theme", onTheme);
    return () => window.removeEventListener("hub:theme", onTheme);
  }, []);

  return (
    <div
      role="group"
      aria-label="HUB.OS visual theme"
      className={cn("inline-flex items-center gap-0.5 rounded-full border border-line-2 bg-white/[0.03] p-1", className)}
    >
      {THEMES.map((t) => {
        const active = current === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => setTheme(t.id)}
            title={`${t.label} — ${t.desc}`}
            aria-label={`Switch theme to ${t.label}`}
            aria-pressed={active}
            className={cn(
              "relative flex items-center gap-1.5 rounded-full transition-colors",
              showLabels ? "px-3 py-1.5 font-mono text-[10px] tracking-wider" : "h-7 w-7 justify-center"
            )}
          >
            {active && (
              <motion.span
                layoutId={showLabels ? "theme-pill-mobile" : "theme-pill-nav"}
                className="absolute inset-0 rounded-full bg-white/10 ring-1 ring-white/20"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            <span
              className="relative h-2.5 w-2.5 rounded-full transition-transform"
              style={{
                background: t.primary,
                boxShadow: active ? `0 0 10px ${t.primary}` : undefined,
                transform: active ? "scale(1.15)" : "scale(0.9)",
              }}
            />
            {showLabels && <span className={cn("relative", active ? "text-fg" : "text-mute")}>{t.short}</span>}
          </button>
        );
      })}
    </div>
  );
}
