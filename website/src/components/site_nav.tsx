'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation, repository } from '@/data/content';

export default function SiteNav() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link href="/" className="wordmark"><span className="mark" aria-hidden="true">RH</span> Robotics Hub</Link>
        <nav aria-label="Main navigation">
          {navigation.map(([path, label]) => (
            <Link key={path} href={path} aria-current={pathname === path ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
        <a className="repo-link" href={repository}>GitHub ↗</a>
      </div>
    </header>
  );
}
