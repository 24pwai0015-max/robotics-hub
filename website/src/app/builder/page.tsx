import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = { title: 'Builder' };
export default function BuilderPage() {
  return (
    <>
      <header className="page-head"><h1>The builder</h1><p className="lede">A BS Artificial Intelligence student developing practical robotics knowledge and agentic automation skills through structured self-study.</p></header>
      <section className="section narrow"><h2>Purpose</h2><p>Connect artificial intelligence to physical systems by understanding electronics, control and perception from first principles. Build a credible, budget-conscious final-year project and portfolio.</p><h2>Working philosophy</h2><ul><li>Learn, understand, document, implement, verify.</li><li>Use AI assistance while understanding and testing the underlying engineering.</li><li>Preserve mistakes, assumptions and observations in the learning record.</li><li>Prioritize safe, feasible experiments over unverified claims.</li></ul><h2>Long-term direction</h2><p>Progress toward intelligent machines that sense, reason and act within verified constraints.</p><Link href="/connect">Connect with the project →</Link></section>
    </>
  );
}
