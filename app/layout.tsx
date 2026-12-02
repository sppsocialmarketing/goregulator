import type { Metadata, Viewport } from 'next';
import './globals.css';
import './accessibility.css';
import './showroom.css';
import { AgeGate } from '@/components/AgeGate';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Regulator | Product Showroom', template: '%s | Regulator' },
  description: 'Explore the Regulator Classic and Inspired vape collections.',
  alternates: { canonical: '/' },
};

export const viewport: Viewport = { themeColor: '#f4f4f2', colorScheme: 'light' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><AgeGate /><div id="site-shell">{children}</div></body></html>;
}
