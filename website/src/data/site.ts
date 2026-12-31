// NOTE: Placeholder / design-phase content. Real data will be wired in later.

export const site = {
  name: "Robotics Hub",
  short: "HUB",
  robot: "RoboNova",
  builder: "Arsalan",
  handle: "robo.0x",
  role: "AI Student · Aspiring Agent Automation Developer",
  tagline: "Building a robot that thinks — from the first electron.",
  description:
    "Robotics Hub is a two-year, self-funded engineering programme to design, build and ship a personal AI robot — an LLM-driven brain inside a sensor-equipped body, documented from first principles.",
  github: "https://github.com/24pwai0015-max/robotics-hub",
  email: "hello@roboticshub.dev",
  started: "2026",
  duration: "2 Years",
  budget: 500,
};

export type NavItem = { label: string; href: string; code: string; soon?: boolean; desc: string };

export const nav: NavItem[] = [
  { label: "Hub", href: "/", code: "01", desc: "Mission control & overview" },
  { label: "Lab", href: "/lab", code: "02", desc: "Curriculum, phases & method" },
  { label: "Experiments", href: "/experiments", code: "03", desc: "Tests, trials & results" },
  { label: "Hardware", href: "/hardware", code: "04", desc: "3D exploded view & BOM" },
  { label: "Simulations", href: "/simulations", code: "05", desc: "Playable circuits, PWM & radar" },
  { label: "Connect", href: "/connect", code: "06", desc: "Open a channel" },
];

// Suggested future sections — shown as "soon" in the command palette & footer
export const futureNav: NavItem[] = [
  { label: "RoboNova", href: "#", code: "07", soon: true, desc: "Flagship robot launch showcase" },
  { label: "Logbook", href: "#", code: "08", soon: true, desc: "Daily dev-log & repo notes" },
  { label: "Docs & Schematics", href: "#", code: "09", soon: true, desc: "Circuit diagrams & roadmap PDF" },
  { label: "Telemetry", href: "#", code: "10", soon: true, desc: "Live robot WebSocket dashboard" },
];

export const socials = [
  { name: "GitHub", handle: "24pwai0015-max", url: "https://github.com/24pwai0015-max/robotics-hub", color: "#e9edf7" },
  { name: "YouTube", handle: "@Robonovalab-9", url: "https://www.youtube.com/@Robonovalab-9", color: "#ff5c5c" },
  { name: "Instagram", handle: "@robo.0x", url: "https://instagram.com/robo.0x", color: "#ff5c8a" },
  { name: "LinkedIn", handle: "coming soon", url: "#", color: "#5ca8ff" },
  { name: "TikTok", handle: "@robo.0x", url: "#", color: "#5cf2ff" },
] as const;
