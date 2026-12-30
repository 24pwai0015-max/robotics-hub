import type { Metadata } from 'next';
import { subsystems, source } from '@/data/content';
export const metadata: Metadata = { title: 'System concept' };
export default function SystemPage() {
  return (
    <>
      <header className="page-head"><h1>System concept</h1><p className="lede">A proposed intelligent service robot. No dimensions, locomotion type, controller architecture or power rating has been finalized.</p></header>
      <div className="notice"><strong>Concept only.</strong> The original 2–3 ft, 8–12 kg, legged, Li-ion service robot proposal was exploratory. It is not an approved specification or built system.</div>
      <section className="section"><h2>Subsystem explorer</h2><p>Select an engineering subsystem to view the design intent and evidence.</p><div className="details-list">{subsystems.map(([name,components,status])=><details key={name}><summary>{name}</summary><div><p>{components}</p><p><strong>Evidence:</strong> {status}</p></div></details>)}</div></section>
      <section className="section"><h2>Current inventory</h2><p>ESP32, candidate dual motor driver, unidentified DC motor, NiCd cells, holder, meter, breadboards, jumper wires, LED and resistor.</p><a href={source('hardware/hardware_inventory.md')}>Detailed inventory →</a></section>
    </>
  );
}
