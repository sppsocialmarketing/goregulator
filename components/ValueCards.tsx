import { BadgeCheck, Leaf, HandCoins, MessagesSquare } from 'lucide-react';

const values = [
  { icon: BadgeCheck, number: '01', title: 'DOH Compliant', body: 'Every Regulator product adheres to Washington Department of Health regulations.' },
  { icon: Leaf, number: '02', title: 'Pesticide Free', body: 'Peace of mind, packed in. Regulator products are 100% pesticide free.' },
  { icon: HandCoins, number: '03', title: 'Great Value', body: 'The perfect intersection of quality and price. That is the whole point.' },
  { icon: MessagesSquare, number: '04', title: 'Community', body: 'Join 1,000+ Discord members and get direct access to the Regulator crew.' }
];

export function ValueCards() { return <section className="section values"><header className="sectionHeader"><p className="eyebrow">The standard</p><h2>GOOD PRODUCT.<br />ZERO PRETENSE.</h2></header><div className="valueGrid">{values.map(({ icon: Icon, ...value }) => <article className="valueCard" key={value.number}><div><span>{value.number}</span><Icon aria-hidden="true" /></div><h3>{value.title}</h3><p>{value.body}</p></article>)}</div></section>; }
