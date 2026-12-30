import type { Metadata } from 'next';
import Link from 'next/link';
import { topics, source } from '@/data/content';
import LedCalculator from '@/components/led_calculator';

export const metadata: Metadata = { title: 'Learning' };
export default function LearningPage() {
  return (
    <>
      <header className="page-head"><h1>Learning lab</h1><p className="lede">Study by engineering concept. Each entry opens the actual notes and historical learning evidence.</p><Link className="button" href="/animations">Explore visual lab →</Link></header>
      <div className="topic-grid">
        {topics.map(group => <section className="topic-group" key={group.domain} id={group.domain}><h2>{group.title}</h2><ul className="topic-list">{group.items.map(([slug, title]) => <li key={slug}><a href={source(`learning/${group.domain}/${slug}/${slug === 'concept_design' ? 'concept_design' : 'notes'}.md`)}>{title}<span aria-hidden="true">→</span></a></li>)}</ul></section>)}
      </div>
      <LedCalculator />
    </>
  );
}
