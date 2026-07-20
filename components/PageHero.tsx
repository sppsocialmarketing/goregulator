export function PageHero({ eyebrow, title, body, accent = 'acid' }: { eyebrow: string; title: string; body: string; accent?: 'acid' | 'orange' | 'pink' }) {
  return <section className={`pageHero ${accent}`}><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="pageHeroBody">{body}</p><div className="crosshair" aria-hidden="true">+</div></section>;
}
