import type { Metadata } from 'next';
import { repository } from '@/data/content';
export const metadata: Metadata = { title: 'Connect' };
export default function ConnectPage() {
  return (
    <>
      <header className="page-head"><h1>Connect</h1><p className="lede">Follow the work, discuss an engineering question or contribute an improvement.</p></header>
      <section className="section narrow"><h2>GitHub</h2><p>The repository is the primary place to review learning notes, experiment evidence and source code.</p><div className="actions"><a className="button primary" href={repository}>Open repository ↗</a><a href={`${repository}/issues`}>Issues ↗</a></div></section>
      <section className="section narrow"><h2>Existing social accounts</h2><ul className="topic-list"><li><a href="https://www.youtube.com/@Robonovalab-9">YouTube ↗</a></li><li><a href="https://instagram.com/robo.0x">Instagram ↗</a></li></ul><p className="small">Existing external handles are retained as supplied by the original project; account ownership and current availability have not been independently checked.</p></section>
    </>
  );
}
