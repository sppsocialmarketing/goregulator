import Link from 'next/link';
import { navigation, site } from '@/lib/site';

const disclaimer = 'Cannabis has intoxicating effects and may be habit forming. Cannabis can impair concentration, coordination, and judgment. Do not operate a vehicle or machinery under the influence of this drug. There may be health risks associated with consumption of this product. For use only by adults twenty-one and older. Keep out of the reach of children. Cannabis products may be purchased by persons twenty-one years of age or older.';

export function Footer() {
  return <footer className="footer">
    <div className="footerLead"><p className="eyebrow">Washington grown energy</p><h2>KEEP IT<br /><span>REGULATED.</span></h2></div>
    <div className="footerGrid"><div><p className="footerLogo">R// REGULATOR</p><p>High-quality cannabis at a price built for real life.</p></div><nav aria-label="Footer sitemap"><p className="footerLabel">Sitemap</p>{navigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}<Link href="/sitemap.xml">XML Sitemap</Link></nav><div id="community"><p className="footerLabel">Community</p><p>Join 1,000+ members on Discord and talk directly with the crew.</p><a className="textLink" href={site.discordUrl} target="_blank" rel="noreferrer">Join the Discord ↗</a></div></div>
    <div className="legal"><p>{disclaimer}</p><p>WAC 314-55-155(5)</p></div>
  </footer>;
}
