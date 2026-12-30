import MotionTitle from "@/components/motion_title";
import Link from 'next/link';
import { source } from '@/data/content';

export default function HomePage() {
  return (
    <>
      <MotionTitle />
      <section className="hero">
        <div>
          <p className="eyebrow">Engineering workspace</p>
          <h1>From circuits<br />to intelligent machines.</h1>
          <p className="lede">A first-principles robotics journey, connecting electronics, embedded control, perception and AI through reproducible experiments.</p>
          <div className="actions"><Link className="button primary" href="/learning-lab">Explore learning</Link><Link className="button" href="/projects">View experiments</Link><Link className="button" href="/animations">Open visual lab</Link></div>
        </div>
        <aside className="summary">
          <h2>Current bench status</h2>
          <div className="status-line"><span className="state demonstrated">Demonstrated</span><strong>Red LED illumination</strong><p>Student-reported; circuit verification pending.</p></div>
          <div className="status-line"><span className="state simulated">Simulated</span><strong>Motor command control</strong><p>Offline C++ and JavaScript model; no hardware I/O.</p></div>
          <div className="status-line"><span className="state next">Next</span><strong>DC motor fundamentals</strong><p>Replace meter battery and identify the driver and motor.</p></div>
        </aside>
      </section>
      <section className="section">
        <div className="section-head"><h2>Engineering domains</h2><Link href="/learning-lab">Learning index →</Link></div>
        <div className="domain-grid">
          {[['Robotics fundamentals', 'Mechanisms, joints, actuators, sensors and system design.', '/learning-lab#robotics_fundamentals'], ['Electronics', 'Voltage, current, power, circuit analysis and measurement.', '/learning-lab#electronics'], ['Embedded systems', 'Motor drivers, PWM and ESP32 integration. Planned hardware work.', '/system'], ['AI and autonomy', 'Perception, planning and bounded command interfaces. Future research.', '/architecture']].map(([title, description, href]) => <Link className="domain" href={href} key={title}><h3>{title} <span aria-hidden="true">→</span></h3><p>{description}</p></Link>)}
        </div>
      </section>
      <section className="section journal">
        <div><p className="eyebrow">December 30, 2026</p><h2>Latest learning record</h2><p>Battery series/parallel, meter operation, breadboard connectivity and the first reported physical LED demonstration.</p><a href={source('PROGRESS.md')}>Read the progress log →</a></div>
        <div><h3>Evidence before assumptions</h3><p>Cell readings of 1.78, 1.67 and 1.78 V and a resistance reading of about 218 Ω are provisional because the meter indicated low battery. Motor testing remains pending.</p><a href={source('hardware/hardware_inventory.md')}>Review inventory →</a></div>
      </section>
    </>
  );
}
