import type { Metadata } from 'next';
import { milestones, source } from '@/data/content';
export const metadata: Metadata = { title: 'Progress' };
export default function JourneyPage() {
  return (
    <>
      <header className="page-head"><h1>Development progress</h1><p className="lede">Milestones classified by evidence, without speculative completion percentages.</p><a href={source('PROGRESS.md')}>Full progress log ↗</a></header>
      <ol className="timeline">{milestones.map(([status,title,description])=><li key={title}><span className={`state ${status.toLowerCase()}`}>{status}</span><div><h2>{title}</h2><p>{description}</p></div></li>)}</ol>
    </>
  );
}
