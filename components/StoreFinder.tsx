'use client';

import { useMemo, useState } from 'react';
import { stores } from '@/lib/site';

const productTypes = ['All', 'Vape', 'Concentrates', 'Live Resin', 'Disposables'];

export function StoreFinder() {
  const [query, setQuery] = useState('');
  const [product, setProduct] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return stores.filter((store) => {
      const matchesProduct = product === 'All' || store.products.includes(product);
      const matchesQuery =
        !q ||
        store.name.toLowerCase().includes(q) ||
        store.city.toLowerCase().includes(q) ||
        store.region.toLowerCase().includes(q) ||
        store.address.toLowerCase().includes(q);

      return matchesProduct && matchesQuery;
    });
  }, [query, product]);

  return (
    <section className="section storeFinder" id="store-finder">
      <div className="sectionHeader">
        <p className="eyebrow">Store finder</p>
        <h2>Find Regulator near you</h2>
        <p>Search by city, region, store name, or product type.</p>
      </div>

      <div className="finderControls">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search Seattle, Tacoma, Cle Elum..."
          aria-label="Search stores"
        />
        <select value={product} onChange={(event) => setProduct(event.target.value)} aria-label="Filter by product">
          {productTypes.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <div className="storeGrid">
        {filtered.map((store) => (
          <article className="storeCard" key={`${store.name}-${store.city}`}>
            <p className="tag">{store.region}</p>
            <h3>{store.name}</h3>
            <p>{store.address}</p>
            {store.phone ? <p>{store.phone}</p> : null}
            <div className="chips">
              {store.products.map((item) => <span key={item}>{item}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
