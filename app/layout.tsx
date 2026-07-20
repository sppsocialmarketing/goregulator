import type { Metadata, Viewport } from 'next';
import './globals.css';
import './accessibility.css';
import { AgeGate } from '@/components/AgeGate';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { site } from '@/lib/site';

export const metadata: Metadata = { metadataBase: new URL(site.url), title: { default: 'Regulator | Washington Cannabis', template: '%s | Regulator' }, description: site.description };
export const viewport: Viewport = { themeColor: '#11100e', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body><AgeGate /><div id="site-shell"><Header /><main>{children}</main><Footer /></div></body></html>; }
