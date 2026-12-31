import type { Metadata } from "next";
import HardwareView from "@/components/hardware/HardwareView";

export const metadata: Metadata = { title: "Hardware" };

export default function HardwarePage() {
  return <HardwareView />;
}
