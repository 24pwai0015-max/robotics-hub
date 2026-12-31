// Placeholder curriculum data (from "all about robotics hub.pdf"). Will be connected to the repo later.

export type PhaseStatus = "active" | "next" | "locked" | "done";

export type Phase = {
  id: number;
  title: string;
  short: string;
  duration: string;
  status: PhaseStatus;
  progress: number;
  topics: string[];
  outcome: string;
};

export const phases: Phase[] = [
  {
    id: 0,
    title: "Robotics Foundation",
    short: "Foundation",
    duration: "2 weeks",
    status: "active",
    progress: 86,
    topics: ["What is a robot? Types & anatomy", "Sensors, actuators, controllers", "Arduino vs Pi vs ESP32", "The Sense → Think → Act loop", "Electronics & power architecture"],
    outcome: "A complete mental model of how a robot is put together.",
  },
  {
    id: 1,
    title: "Electronics",
    short: "Electronics",
    duration: "3 weeks",
    status: "next",
    progress: 0,
    topics: ["Voltage, current, resistance", "Breadboarding — LEDs, buttons", "Servo & DC motors", "Motor drivers (H-Bridge)"],
    outcome: "Build and debug real circuits with confidence.",
  },
  {
    id: 2,
    title: "Arduino",
    short: "Arduino",
    duration: "4 weeks",
    status: "locked",
    progress: 0,
    topics: ["LED control & PWM", "Button input & debouncing", "Distance sensing", "Servo + motor control"],
    outcome: "A microcontroller that senses and moves.",
  },
  {
    id: 3,
    title: "Raspberry Pi",
    short: "Raspberry Pi",
    duration: "4 weeks",
    status: "locked",
    progress: 0,
    topics: ["Linux fundamentals", "GPIO with Python", "Camera module", "Networking & SSH"],
    outcome: "An on-board Linux brain for higher-level tasks.",
  },
  {
    id: 4,
    title: "Computer Vision",
    short: "Vision",
    duration: "6 weeks",
    status: "locked",
    progress: 0,
    topics: ["Face detection & recognition", "Object detection", "Tracking", "Edge inference"],
    outcome: "RoboNova recognises people and objects.",
  },
  {
    id: 5,
    title: "ROS2",
    short: "ROS2",
    duration: "6 weeks",
    status: "locked",
    progress: 0,
    topics: ["Nodes & topics", "Publishers / subscribers", "Services", "Launch files"],
    outcome: "A modular, message-driven robot software stack.",
  },
  {
    id: 6,
    title: "RoboNova Prototype",
    short: "Prototype",
    duration: "8 weeks",
    status: "locked",
    progress: 0,
    topics: ["Chassis & mechanical build", "Camera + mic + speaker", "Motors + sensors", "Pi ↔ Arduino integration"],
    outcome: "One physical, integrated robot.",
  },
  {
    id: 7,
    title: "AI Integration",
    short: "AI",
    duration: "10 weeks",
    status: "locked",
    progress: 0,
    topics: ["LLM reasoning", "Persistent memory", "Planning & task execution", "Voice assistant"],
    outcome: "A robot that talks, remembers and acts.",
  },
];

export const method = [
  { k: "Learn", d: "Study the concept from first principles." },
  { k: "Understand", d: "Explain it back — no hand-waving." },
  { k: "Practice", d: "Small drills until it feels natural." },
  { k: "Assignment", d: "A focused mini assignment." },
  { k: "Mini Project", d: "Ship a tiny working artifact." },
  { k: "Review", d: "Quiz, reflect, document." },
  { k: "Move Forward", d: "Only then — next topic." },
];

export const week = [
  { d: "Mon", a: "Learn", v: 0.8 },
  { d: "Tue", a: "Learn", v: 0.85 },
  { d: "Wed", a: "Learn", v: 0.75 },
  { d: "Thu", a: "Learn", v: 0.9 },
  { d: "Fri", a: "Rest", v: 0.12 },
  { d: "Sat", a: "Learn + Practice", v: 1 },
  { d: "Sun", a: "Review + Project", v: 0.95 },
];

export const milestones = [
  { v: "v0.1", t: "Architecture & Design", d: "Mission, features, block diagram.", status: "active" as const },
  { v: "v0.5", t: "Sensors & Movement", d: "It senses the world and drives.", status: "next" as const },
  { v: "v1.0", t: "Mobile Robot + Vision", d: "Navigates and sees.", status: "locked" as const },
  { v: "v2.0", t: "Voice & AI", d: "Talks, listens, remembers.", status: "locked" as const },
  { v: "FINAL", t: "Presentation Ready", d: "The complete RoboNova.", status: "locked" as const },
];

export const tracks = {
  brain: ["Python", "NumPy", "Pandas", "Machine Learning", "APIs", "Agent Automation", "LangChain / CrewAI"],
  body: ["Electronics", "Arduino", "Raspberry Pi", "Sensors", "Motors", "ROS2", "Integration"],
};

export const currentFocus = {
  phase: "Phase 0",
  week: "Week 2",
  day: "Day 6",
  title: "Circuit Integration & Troubleshooting",
  bullets: ["Flyback diode protection", "Isolated power domains", "Common ground verification", "6-step debug workflow"],
};
