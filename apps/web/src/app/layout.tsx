import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { SITE_URL } from '../lib/areas';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'BACHAT | Construction surplus in Pune', template: '%s | BACHAT' },
  description: 'Buy and sell leftover tiles, fittings and building materials near you in Pune.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <header className="bar">
          <div className="wrap"><Link href="/">BACHAT</Link></div>
        </header>
        <main className="wrap">{children}</main>
      </body>
    </html>
  );
}