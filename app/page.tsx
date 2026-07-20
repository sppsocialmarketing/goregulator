import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { ValueCards } from '@/components/ValueCards';
import { Reviews } from '@/components/Reviews';
import { site } from '@/lib/site';

const categories = [
  { href: '/vape', number: '01', title: 'Vape', copy: 'Classic staples and flavor-first Inspired drops.', className: 'catAcid' },
  { href: '/concentrates', number: '02', title: 'Concentrates', copy: 'Clean, potent, priced for repeat sessions.', className: 'catOrange' },
  { href: '/live-resin', number: '03', title: 'Live Resin', copy: 'Full-spectrum flavor. Nothing muted.', className: 'catPink' },
  { href: '/disposables', number: '04', title: 'Disposables', copy: 'Pocket-ready hardware, cloud-ready output.', className: 'catPaper' }
];

export default function Home() { return <><Hero /><Marquee items={['WASHINGTON MADE', 'PESTICIDE FREE', 'HIGH QUALITY', 'FAIR PRICE']} /><section className="section drops"><header className="sectionHeader split"><div><p className="eyebrow">Choose your format</p><h2>FIND YOUR<br />FREQUENCY.</h2></div><p>Regulator makes cannabis for real people—not glass cases. Pick a lane or try the whole lineup.</p></header><div className="categoryGrid">{categories.map((category) => <Link className={`categoryCard ${category.className}`} href={category.href} key={category.href}><span>{category.number} //</span><h3>{category.title}</h3><p>{category.copy}</p><strong>Explore ↗</strong></Link>)}</div></section><ValueCards /><Reviews /><section className="communityBand" id="community"><p className="eyebrow">1,000+ deep</p><h2>THE GROUP CHAT<br />IS ALWAYS OPEN.</h2><p>Reviews, product questions, drop talk, and direct access to us.</p><a className="button buttonInk" href={site.discordUrl} target="_blank" rel="noreferrer">Join our Discord ↗</a></section><section className="storeCallout"><p className="eyebrow">Available across Washington</p><h2>YOUR NEXT DROP<br />IS CLOSER THAN YOU THINK.</h2><Link className="button buttonAcid" href="/stores">Open store finder</Link></section></>; }
