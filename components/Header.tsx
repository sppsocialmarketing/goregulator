import Link from 'next/link';
import { navItems } from '@/lib/site';
import { SiteLogo } from '@/components/SiteLogo';

export function Header() {
  return (
    <header className="siteHeader">
      <Link href="/" className="brand" aria-label="Regulator home">
        <SiteLogo showText />
      </Link>
      <nav className="mainNav" aria-label="Main navigation">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>{item.label}</Link>
        ))}
      </nav>
    </header>
  );
}
