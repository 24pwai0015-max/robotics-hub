'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation, repository } from '@/data/content';

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header className="site-header">
      <div className="nav-shell" onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}>
        <Link onClick={() => setOpen(false)} href="/" className="wordmark"><span className="mark" aria-hidden="true">RH</span> Robotics Hub</Link>
        <button type="button" ref={toggle} className="menu-toggle" aria-controls="site-links"
          aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="site-links" aria-label="Main navigation" data-open={open}>
          {navigation.map(([path, label]) => (
            <Link onClick={() => setOpen(false)} key={path} href={path} aria-current={pathname === path ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
        <a className="repo-link" href={repository}>GitHub →</a>
      </div>
    </header>
  );
}
