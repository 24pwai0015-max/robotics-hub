import type { Metadata } from "next";
import SimulationsView from "@/components/simulations/SimulationsView";

export const metadata: Metadata = { title: "Simulations" };

export default function SimulationsPage() {
  return <SimulationsView />;
}
