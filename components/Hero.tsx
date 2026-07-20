import Link from 'next/link';

export function Hero() {
  return <section className="hero"><div className="heroStamp">21+<br />WA ONLY</div><p className="heroKicker">Quality cannabis // no luxury tax</p><h1>LOUD<br /><span>BY DESIGN.</span></h1><div className="heroBottom"><p>Vapes and concentrates engineered for big flavor, clean sessions, and everyday prices.</p><div className="heroActions"><Link className="button buttonAcid" href="/vape">Shop the drops</Link><Link className="button buttonGhostLight" href="/stores">Find a store</Link></div></div><div className="heroTicker">WASHINGTON MADE · PESTICIDE FREE · DOH COMPLIANT · REGULATOR®</div></section>;
}
