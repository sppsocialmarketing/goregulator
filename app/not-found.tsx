import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="pageHero">
      <p className="eyebrow">404</p>
      <h1>Page not found.</h1>
      <p>This page wandered off like a cart in a parking lot.</p>
      <Link className="btn primary" href="/">Back home</Link>
    </section>
  );
}
