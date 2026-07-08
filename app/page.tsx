import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { ValueCards } from '@/components/ValueCards';
import { Reviews } from '@/components/Reviews';
import { StoreFinder } from '@/components/StoreFinder';
import { ProductSection } from '@/components/ProductSection';

const collections = [
  { href: '/vape', title: 'Vape', text: 'Classic Collection and Inspired Collection carts.' },
  { href: '/live-resin', title: 'Live Resin', text: 'Artwork-ready live resin product page.' },
  { href: '/disposables', title: 'Disposables', text: 'Fast product browsing for disposable artwork.' },
  { href: '/concentrates', title: 'Concentrates', text: 'Dabs and concentrate product visuals.' }
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueCards />
      <section className="section">
        <div className="sectionHeader">
          <p className="eyebrow">Collections</p>
          <h2>Built for easy browsing.</h2>
          <p>Each product page uses simple public folder uploads, because nobody needs a CMS just to post square product art. Tiny win. Big sanity.</p>
        </div>
        <div className="collectionGrid">
          {collections.map((item) => (
            <Link href={item.href} className="collectionCard" key={item.href}>
              <span>{item.title}</span>
              <p>{item.text}</p>
            </Link>
          ))}
        </div>
      </section>
      <ProductSection
        folder="inspired"
        title="Featured Inspired Collection"
        text="Drop files like Inspired-01.png into public/products/inspired to feature them here."
      />
      <Reviews />
      <StoreFinder />
    </>
  );
}
