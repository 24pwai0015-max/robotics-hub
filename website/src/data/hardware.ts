// Placeholder hardware bill of materials — design phase.

export type HwStatus = "owned" | "ordered" | "planned";
export type HwCategory = "Brain" | "Sense" | "Act" | "Power";

export type Hardware = {
  id: string;
  name: string;
  category: HwCategory;
  role: string;
  specs: string[];
  status: HwStatus;
  cost: number;
  /** hotspot position on blueprint (percent) */
  spot?: { x: number; y: number };
};

export const hwCategories: HwCategory[] = ["Brain", "Sense", "Act", "Power"];

export const categoryMeta: Record<HwCategory, { color: string; label: string; desc: string }> = {
  Brain: { color: "#8f7dff", label: "Brain", desc: "Compute & control" },
  Sense: { color: "#5cf2ff", label: "Sense", desc: "Perceive the world" },
  Act: { color: "#ffb547", label: "Act", desc: "Move & speak" },
  Power: { color: "#4dffb0", label: "Power", desc: "Energy & regulation" },
};

export const hardware: Hardware[] = [
  { id: "rpi5", name: "Raspberry Pi 5", category: "Brain", role: "High-level brain: vision, AI, ROS2", specs: ["Quad A76 @ 2.4GHz", "8GB RAM", "Linux"], status: "planned", cost: 80, spot: { x: 50, y: 52 } },
  { id: "uno", name: "Arduino Uno R4", category: "Brain", role: "Real-time motor & sensor control", specs: ["RA4M1 48MHz", "14 GPIO", "5V logic"], status: "owned", cost: 25, spot: { x: 38, y: 62 } },
  { id: "esp32", name: "ESP32-S3", category: "Brain", role: "Wireless co-processor", specs: ["Wi-Fi + BLE", "Dual core", "3.3V"], status: "ordered", cost: 9 },
  { id: "cam", name: "Pi Camera v3", category: "Sense", role: "RoboNova's eye", specs: ["12MP", "Autofocus", "HDR"], status: "planned", cost: 27, spot: { x: 50, y: 18 } },
  { id: "sonar", name: "HC-SR04 Ultrasonic", category: "Sense", role: "Obstacle distance", specs: ["2cm – 4m", "40kHz", "±3mm"], status: "owned", cost: 3, spot: { x: 50, y: 74 } },
  { id: "imu", name: "MPU-6050 IMU", category: "Sense", role: "Orientation & motion", specs: ["6-axis", "I²C", "±16g"], status: "ordered", cost: 4 },
  { id: "mic", name: "USB Mic Array", category: "Sense", role: "Hearing & wake-word", specs: ["4-mic", "Far-field", "USB"], status: "planned", cost: 35, spot: { x: 64, y: 30 } },
  { id: "motors", name: "DC Gear Motors ×2", category: "Act", role: "Differential drive", specs: ["6–12V", "200 RPM", "Encoders"], status: "owned", cost: 18, spot: { x: 24, y: 86 } },
  { id: "l298n", name: "L298N Motor Driver", category: "Act", role: "Dual H-bridge control", specs: ["2A / channel", "PWM speed", "5–35V"], status: "owned", cost: 5, spot: { x: 62, y: 62 } },
  { id: "servo", name: "SG90 Servos ×2", category: "Act", role: "Head pan / tilt", specs: ["180°", "1.8 kg·cm", "PWM"], status: "owned", cost: 6, spot: { x: 36, y: 30 } },
  { id: "speaker", name: "3W Speaker + Amp", category: "Act", role: "RoboNova's voice", specs: ["I²S amp", "3W", "4Ω"], status: "planned", cost: 10 },
  { id: "lipo", name: "3S LiPo 11.1V", category: "Power", role: "Main energy source", specs: ["2200mAh", "25C", "XT60"], status: "ordered", cost: 28, spot: { x: 50, y: 88 } },
  { id: "buck", name: "LM2596 Buck ×2", category: "Power", role: "5V / 3.3V logic rails", specs: ["3A", "Adjustable", "92% eff."], status: "owned", cost: 4 },
  { id: "pdb", name: "Power Distribution Board", category: "Power", role: "Isolated power domains", specs: ["12V / 5V / 3.3V", "Fused", "Common GND"], status: "planned", cost: 12, spot: { x: 76, y: 86 } },
];
