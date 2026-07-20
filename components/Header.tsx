'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navigation } from '@/lib/site';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  useEffect(() => { const onScroll = () => setCompact(window.scrollY > 40); onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []);
  return <header className={compact ? 'header headerCompact' : 'header'}><Link className="wordmark" href="/" onClick={() => setOpen(false)}><span>R//</span> REGULATOR</Link><button className="menuButton" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button><nav id="main-navigation" className={open ? 'nav navOpen' : 'nav'} aria-label="Main navigation">{navigation.slice(1).map((item) => <Link key={item.href} aria-current={pathname === item.href ? 'page' : undefined} className={pathname === item.href ? 'active' : ''} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}</nav><Link className="headerCta" href="/stores">Find stores ↗</Link></header>;
}
