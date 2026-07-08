import Link from 'next/link';
import { disclaimer, navItems } from '@/lib/site';
import { SiteLogo } from '@/components/SiteLogo';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footerTop">
        <div>
          <div className="footerLogo"><SiteLogo showText /></div>
          <p>Washington cannabis. Quality without the ridiculous markup.</p>
        </div>
        <div className="footerLinks">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
          <Link href="/sitemap.xml">Sitemap</Link>
        </div>
      </div>
      <p className="disclaimer">{disclaimer}</p>
    </footer>
  );
}
