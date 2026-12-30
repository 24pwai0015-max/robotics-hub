import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Architecture' };
export default function ArchitecturePage() {
  return (
    <>
      <header className="page-head"><h1>System architecture</h1><p className="lede">A conceptual information and power model. Actual hardware interfaces are not yet approved.</p></header>
      <section className="section"><h2>Information flow</h2><ol className="flow" aria-label="Proposed information flow">{['Sensors','Perception','Agent / planner','Command validation','Embedded control','Actuators'].map(x=><li key={x}>{x}</li>)}</ol><p>Sensor feedback returns to perception and control. An agent can propose a bounded command, while deterministic validation and stop conditions govern physical output.</p></section>
      <section className="section"><h2>Power and signal separation</h2><div className="diagram-grid"><div><h3>Logic path</h3><p>Suitable regulated supply → microcontroller → driver control inputs.</p></div><div><h3>Motor path</h3><p>Compatible rated supply → appropriate driver → motor. Verify ratings and protections first.</p></div><div><h3>Signal reference</h3><p>Shared reference where the interface requires it. Avoid routing unverified motor current through logic wiring or breadboard terminals.</p></div></div></section>
      <section className="section"><h2>Candidate technologies</h2><p>ESP32, Arduino and Raspberry Pi for embedded and higher-level computing; C++, Python, ROS, OpenCV and ML frameworks for future investigations. Selection depends on project scope, budget and measured requirements.</p></section>
    </>
  );
}
