import Hero from "@/components/home/Hero";
import Manifesto from "@/components/home/Manifesto";
import TwoTracks from "@/components/home/TwoTracks";
import SenseThinkAct from "@/components/home/SenseThinkAct";
import ModulesBento from "@/components/home/ModulesBento";
import Milestones from "@/components/home/Milestones";
import FinalCTA from "@/components/home/FinalCTA";
import { Marquee } from "@/components/ui/motion";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="border-y border-line bg-ink-2 py-5">
        <Marquee speed={45}>
          {["Electronics", "Arduino", "Raspberry Pi", "Computer Vision", "ROS2", "LLM Reasoning", "Voice", "Memory", "Autonomy"].map((w) => (
            <span key={w} className="flex items-center gap-12 font-display text-2xl text-mute">
              {w}
              <span className="text-cyan">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
      <Manifesto />
      <TwoTracks />
      <SenseThinkAct />
      <ModulesBento />
      <Milestones />
      <FinalCTA />
    </>
  );
}
