"use client";

import { motion, useInView, useMotionValue, useSpring, animate } from "framer-motion";
import { ReactNode, useEffect, useRef, useState, MouseEvent, CSSProperties } from "react";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;

/* ---------------- Reveal (fade + rise on scroll) ---------------- */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- SplitText (word-by-word mask reveal) ---------------- */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  highlight = [],
  highlightClass = "text-gradient",
  as: Tag = "span",
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  highlight?: string[];
  highlightClass?: string;
  as?: "span" | "h1" | "h2" | "h3" | "p";
}) {
  const words = text.split(" ");
  const MotionTag = motion[Tag];
  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom" aria-hidden>
          <motion.span
            className={cn("inline-block", highlight.includes(w.replace(/[.,—]/g, "")) && highlightClass)}
            variants={{
              hidden: { y: "110%", rotate: 4 },
              show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease } },
            }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && "\u00A0"}
        </span>
      ))}
    </MotionTag>
  );
}

/* ---------------- Magnetic wrapper ---------------- */
export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15, mass: 0.3 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15, mass: 0.3 });
  const onMove = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x, y }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- Spotlight card (mouse-follow glow border) ---------------- */
export function Spotlight({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      style={style}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        ref.current!.style.setProperty("--mx", `${e.clientX - r.left}px`);
        ref.current!.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className={cn("spotlight", className)}
    >
      {children}
    </div>
  );
}

/* ---------------- Tilt card (3D perspective) ---------------- */
export function Tilt({ children, className, max = 8 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 150, damping: 15 });
  const ry = useSpring(0, { stiffness: 150, damping: 15 });
  return (
    <motion.div
      ref={ref}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry.set(px * max * 2);
        rx.set(-py * max * 2);
      }}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- Counter (animated number) ---------------- */
export function Counter({ to, prefix = "", suffix = "", duration = 2, className }: { to: number; prefix?: string; suffix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setVal(v) });
    return () => c.stop();
  }, [inView, to, duration]);
  return (
    <span ref={ref} className={className}>
      {prefix}
      {Math.round(val).toLocaleString()}
      {suffix}
    </span>
  );
}

/* ---------------- Scramble (decoding text effect) ---------------- */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$*<>/";
export function Scramble({ text, className, trigger = "view", speed = 28 }: { text: string; className?: string; trigger?: "view" | "hover"; speed?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [out, setOut] = useState(text);
  const run = () => {
    let frame = 0;
    const total = text.length * 2;
    const id = setInterval(() => {
      frame++;
      setOut(
        text
          .split("")
          .map((ch, i) => (ch === " " ? " " : i < frame / 2 ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join("")
      );
      if (frame >= total) clearInterval(id);
    }, speed);
  };
  useEffect(() => {
    if (trigger === "view" && inView) run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);
  return (
    <span ref={ref} className={className} onMouseEnter={trigger === "hover" ? run : undefined}>
      {out}
    </span>
  );
}

/* ---------------- Marquee ---------------- */
export function Marquee({ children, className, reverse = false, speed = 40 }: { children: ReactNode; className?: string; reverse?: boolean; speed?: number }) {
  return (
    <div className={cn("flex overflow-hidden mask-fade-x", className)}>
      <div
        className="flex shrink-0 gap-12 pr-12 animate-marquee"
        style={{ animationDuration: `${speed}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}

/* ---------------- Status dot ---------------- */
export function StatusDot({ color = "var(--color-mint)", className }: { color?: string; className?: string }) {
  return (
    <span className={cn("relative inline-flex h-2 w-2", className)}>
      <span className="absolute inline-flex h-full w-full rounded-full opacity-60 animate-ping-slow" style={{ background: color }} />
      <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
    </span>
  );
}

/* ---------------- Section heading ---------------- */
export function SectionHeading({
  index,
  eyebrow,
  title,
  highlight = [],
  desc,
  align = "left",
  className,
}: {
  index?: string;
  eyebrow: string;
  title: string;
  highlight?: string[];
  desc?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Reveal>
        <div className={cn("flex items-center gap-3 mb-6", align === "center" && "justify-center")}>
          {index && <span className="font-mono text-[0.7rem] text-dim">[{index}]</span>}
          <span className="h-px w-8 bg-gradient-to-r from-cyan to-transparent" />
          <span className="eyebrow">{eyebrow}</span>
        </div>
      </Reveal>
      <SplitText
        as="h2"
        text={title}
        highlight={highlight}
        className="font-display text-[clamp(2.2rem,5vw,4.2rem)] font-medium leading-[1.02] tracking-[-0.035em] text-fg"
      />
      {desc && (
        <Reveal delay={0.2}>
          <p className="mt-6 text-mute text-lg leading-relaxed max-w-2xl" style={align === "center" ? { marginInline: "auto" } : undefined}>
            {desc}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------------- Buttons ---------------- */
export function Corner({ className }: { className?: string }) {
  return (
    <>
      <span className={cn("absolute left-0 top-0 h-3 w-3 border-l border-t border-cyan/60", className)} />
      <span className={cn("absolute right-0 top-0 h-3 w-3 border-r border-t border-cyan/60", className)} />
      <span className={cn("absolute left-0 bottom-0 h-3 w-3 border-l border-b border-cyan/60", className)} />
      <span className={cn("absolute right-0 bottom-0 h-3 w-3 border-r border-b border-cyan/60", className)} />
    </>
  );
}
