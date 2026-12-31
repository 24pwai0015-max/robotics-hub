import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { futureNav, nav, site, socials } from "@/data/site";
import { brandIcon } from "@/components/ui/BrandIcons";
import { Logo } from "@/components/ui/Logo";
import { Marquee } from "@/components/ui/motion";

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden border-t border-line">
      <div className="absolute inset-0 bg-dots opacity-40 mask-radial" />
      <div className="absolute left-1/2 top-0 h-[400px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/10 blur-[120px]" />

      <div className="border-b border-line py-6">
        <Marquee speed={50}>
          {["SENSE", "THINK", "ACT", "LEARN", "BUILD", "DOCUMENT", "ITERATE", "SHIP"].map((w) => (
            <span key={w} className="flex items-center gap-12 font-mono text-xs tracking-[0.4em] text-dim">
              {w} <span className="h-1 w-1 rounded-full bg-cyan" />
            </span>
          ))}
        </Marquee>
      </div>

      <div className="shell relative grid gap-14 py-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <Logo size={40} />
            <span className="font-display text-xl font-semibold">
              Robotics<span className="text-cyan">Hub</span>
            </span>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-mute">{site.description}</p>
          <a href={site.github} target="_blank" rel="noreferrer" className="group mt-8 inline-flex items-center gap-2 font-mono text-xs text-cyan">
            {site.github.replace("https://", "")}
            <ArrowUpRight size={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="md:col-span-2">
          <div className="eyebrow mb-5 text-dim!">Modules</div>
          <ul className="space-y-3">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="group flex items-center gap-2 text-sm text-mute transition hover:text-fg">
                  <span className="font-mono text-[10px] text-dim group-hover:text-cyan">{n.code}</span>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <div className="eyebrow mb-5 text-dim!">In the pipeline</div>
          <ul className="space-y-3">
            {futureNav.map((n) => (
              <li key={n.label} className="flex items-center gap-2 text-sm text-dim">
                {n.label}
                <span className="rounded-full border border-line px-1.5 font-mono text-[8px] text-amber/80">SOON</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="eyebrow mb-5 text-dim!">Signal</div>
          <div className="flex flex-wrap gap-2">
            {socials.map((s) => {
              const Icon = brandIcon[s.name];
              if (s.url === "#") {
                return (
                  <span
                    key={s.name}
                    title={`${s.name} — coming soon`}
                    aria-label={`${s.name} (coming soon)`}
                    className="grid h-11 w-11 cursor-not-allowed place-items-center rounded-full border border-line/60 text-dim/60"
                  >
                    <Icon size={16} />
                  </span>
                );
              }
              return (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  className="grid h-11 w-11 place-items-center rounded-full border border-line text-mute transition hover:-translate-y-1 hover:border-cyan/50 hover:text-fg"
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="shell relative">
        <div className="select-none font-display text-[clamp(4rem,17vw,16rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-outline">ROBOTICS HUB</div>
      </div>

      <div className="shell relative flex flex-col items-start justify-between gap-3 border-t border-line py-6 font-mono text-[10px] tracking-wider text-dim sm:flex-row sm:items-center">
        <span>© {site.started}–2028 {site.name} · Built by {site.builder} ({site.handle})</span>
        <span>DESIGN PREVIEW · PLACEHOLDER DATA</span>
      </div>
    </footer>
  );
}
