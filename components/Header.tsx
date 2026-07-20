'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navigation } from '@/lib/site';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="header"><Link className="wordmark" href="/" onClick={() => setOpen(false)}><span>R//</span> REGULATOR</Link><button className="menuButton" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button><nav className={open ? 'nav navOpen' : 'nav'} aria-label="Main navigation">{navigation.slice(1).map((item) => <Link key={item.href} className={pathname === item.href ? 'active' : ''} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}</nav><Link className="headerCta" href="/stores">Find stores ↗</Link></header>;
}
