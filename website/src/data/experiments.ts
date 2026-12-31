// Placeholder experiments — design phase. Replace with real logs later.

export type ExpStatus = "running" | "complete" | "queued";
export type ExpViz = "wave" | "bars" | "radar" | "pulse" | "spike" | "grid";
export type ExpCategory = "Electronics" | "Control" | "Vision" | "AI" | "Systems";

export type Experiment = {
  id: string;
  title: string;
  category: ExpCategory;
  status: ExpStatus;
  viz: ExpViz;
  hypothesis: string;
  date: string;
  tags: string[];
  metric: { label: string; value: string };
};

export const experimentCategories: Array<"All" | ExpCategory> = ["All", "Electronics", "Control", "Vision", "AI", "Systems"];

export const experiments: Experiment[] = [
  {
    id: "EXP-001",
    title: "Ohm's Law Verification Rig",
    category: "Electronics",
    status: "complete",
    viz: "bars",
    hypothesis: "Measured current will match V/R within 5% across 6 resistor values.",
    date: "2026-09-02",
    tags: ["multimeter", "breadboard"],
    metric: { label: "Error", value: "2.1%" },
  },
  {
    id: "EXP-002",
    title: "Flyback Diode Spike Capture",
    category: "Electronics",
    status: "complete",
    viz: "spike",
    hypothesis: "A 1N4007 across the motor coil clamps back-EMF below 1V over supply.",
    date: "2026-09-28",
    tags: ["inductive load", "protection"],
    metric: { label: "Clamp", value: "0.8 V" },
  },
  {
    id: "EXP-003",
    title: "Motor Stall Voltage Drop",
    category: "Electronics",
    status: "running",
    viz: "wave",
    hypothesis: "Separate logic and motor rails eliminate MCU brown-out on stall.",
    date: "2026-10-06",
    tags: ["power domains", "LiPo"],
    metric: { label: "Min V", value: "4.71 V" },
  },
  {
    id: "EXP-004",
    title: "PWM Servo Sweep Accuracy",
    category: "Control",
    status: "queued",
    viz: "pulse",
    hypothesis: "SG90 positional error stays under 3° across 0–180° sweep.",
    date: "Q1 2027",
    tags: ["PWM", "servo"],
    metric: { label: "Target", value: "< 3°" },
  },
  {
    id: "EXP-005",
    title: "Ultrasonic Obstacle Radar",
    category: "Control",
    status: "queued",
    viz: "radar",
    hypothesis: "HC-SR04 on a servo can map a 180° field at 2 Hz.",
    date: "Q1 2027",
    tags: ["HC-SR04", "mapping"],
    metric: { label: "Range", value: "4 m" },
  },
  {
    id: "EXP-006",
    title: "Face Detection on Raspberry Pi",
    category: "Vision",
    status: "queued",
    viz: "grid",
    hypothesis: "Real-time face detection ≥ 15 FPS on Pi 5 at 640×480.",
    date: "Q2 2027",
    tags: ["OpenCV", "edge"],
    metric: { label: "Goal", value: "15 FPS" },
  },
  {
    id: "EXP-007",
    title: "Wake-Word → STT Pipeline",
    category: "AI",
    status: "queued",
    viz: "wave",
    hypothesis: "End-to-end wake → transcript latency under 600 ms.",
    date: "Q3 2027",
    tags: ["voice", "whisper"],
    metric: { label: "Latency", value: "< 600ms" },
  },
  {
    id: "EXP-008",
    title: "LLM Memory Recall Test",
    category: "AI",
    status: "queued",
    viz: "bars",
    hypothesis: "Vector memory recalls facts from 50 past conversations at 90%+.",
    date: "Q4 2027",
    tags: ["RAG", "memory"],
    metric: { label: "Recall", value: "90%" },
  },
  {
    id: "EXP-009",
    title: "ROS2 Pub/Sub Latency",
    category: "Systems",
    status: "queued",
    viz: "pulse",
    hypothesis: "Pi ↔ laptop topic round-trip under 10 ms on local Wi-Fi.",
    date: "Q2 2027",
    tags: ["ROS2", "DDS"],
    metric: { label: "RTT", value: "< 10ms" },
  },
];
