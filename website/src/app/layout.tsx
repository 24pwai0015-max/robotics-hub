import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import SiteNav from '@/components/site_nav';
import { repository } from '@/data/content';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Robotics Hub', template: '%s | Robotics Hub' },
  description: 'A concept-driven engineering workspace for robotics, electronics, embedded systems and AI.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <SiteNav />
        <main id="main" className="container">{children}</main>
        <footer><div className="footer-inner"><span>Robotics Hub · MIT License</span><a href={repository}>Source repository →</a></div></footer>
      </body>
    </html>
  );
}
