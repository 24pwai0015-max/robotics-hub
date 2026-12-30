import type { Metadata } from 'next';
import { source } from '@/data/content';
export const metadata: Metadata = { title: 'Experiments' };
export default function ProjectsPage() {
  return (
    <>
      <header className="page-head"><h1>Experiments</h1><p className="lede">Trace each result to its evidence. Simulation never establishes physical operation.</p></header>
      <div className="experiment-list">
        <article className="experiment"><span className="state demonstrated">Physically demonstrated</span><h2>Current-limited LED</h2><p>Two nominal 1.2 V NiCd cells and a 220 Ω resistor. The owner reports illumination. Exact wiring and measurements are pending.</p><a href={source('hardware/led_circuit/README.md')}>Experiment record ↗</a></article>
        <article className="experiment"><span className="state simulated">Software only</span><h2>Single-motor control lab</h2><p>Explore direction, ramping, reversal hold, stop and communication loss. C++ and JavaScript share the same controller rules. No physical motor control.</p><div className="actions"><a className="button primary" href="/motor_control_lab.html">Open simulation</a><a href={source('simulation/motor_control/README.md')}>Source and tests ↗</a></div></article>
        <article className="experiment"><span className="state next">Next</span><h2>Motor hardware characterization</h2><p>Confirm motor ratings, driver identification and safe supply before powering the motor. Replace the multimeter battery first.</p><a href={source('learning/motor_control/dc_motor_fundamentals/notes.md')}>Prerequisites ↗</a></article>
      </div>
      <section className="section"><h2>Future experiments</h2><div className="domain-grid">{[['Sensor feedback','Obstacle detection and state estimation.'],['Computer vision','Object detection and tracking.'],['Telemetry analytics','Python, Pandas and diagnostic data.'],['Agent integration','Constrained planning over validated commands.']].map(([title,desc])=><div className="domain" key={title}><h3>{title}</h3><p>{desc}</p><span className="state">Planned</span></div>)}</div></section>
    </>
  );
}
