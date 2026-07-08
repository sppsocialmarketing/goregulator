import Link from 'next/link';

export function Hero() {
  return (
    <section className="hero">
      <div className="heroGlow" />
      <div className="heroContent">
        <p className="eyebrow">Washington State Cannabis</p>
        <h1>Regulator keeps quality high and prices grounded.</h1>
        <p>
          Vapes, disposables, live resin, and concentrates built for everyday customers who want clean, consistent products without shelf-shock pricing.
        </p>
        <div className="heroActions">
          <Link href="/vape" className="btn primary">Explore products</Link>
          <Link href="/stores" className="btn ghost">Find a store</Link>
        </div>
      </div>
      <div className="heroPanel">
        <div className="statCard large">
          <span>DOH</span>
          <strong>Compliant</strong>
        </div>
        <div className="statRow">
          <div className="statCard"><span>100%</span><strong>Pesticide Free</strong></div>
          <div className="statCard"><span>1k+</span><strong>Discord Members</strong></div>
        </div>
      </div>
    </section>
  );
}
