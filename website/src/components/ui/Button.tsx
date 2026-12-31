import Link from "next/link";
import { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  external?: boolean;
};

export function Button({ href, children, variant = "primary", className, external }: Props) {
  const base =
    "group relative inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-medium tracking-tight transition-all duration-500 overflow-hidden";
  const styles =
    variant === "primary"
      ? "bg-fg text-ink hover:shadow-[0_0_40px_rgba(92,242,255,0.45)]"
      : "border border-line-2 text-fg hover:border-cyan/50 bg-white/[0.02]";
  const content = (
    <>
      {variant === "primary" && (
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-cyan via-[#a9f8ff] to-violet transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0" />
      )}
      <span className="relative">{children}</span>
      <span
        className={cn(
          "relative grid h-7 w-7 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45",
          variant === "primary" ? "bg-ink text-fg" : "bg-white/5 text-cyan"
        )}
      >
        <ArrowUpRight size={14} />
      </span>
    </>
  );
  if (external)
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cn(base, styles, className)}>
        {content}
      </a>
    );
  return (
    <Link href={href} className={cn(base, styles, className)}>
      {content}
    </Link>
  );
}
