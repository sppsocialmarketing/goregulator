'use client';

import { useMemo, useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import type { Retailer } from '@/lib/stores';

export function StoreFinder({ retailers }: { retailers: Retailer[] }) {
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('All');
  const cities = useMemo(() => [...new Set(retailers.map((store) => store.city))].sort(), [retailers]);
  const filtered = retailers.filter((store) => {
    const search = query.trim().toLocaleLowerCase();
    return (city === 'All' || store.city === city) && `${store.name} ${store.address} ${store.city}`.toLocaleLowerCase().includes(search);
  });
  const reset = () => { setQuery(''); setCity('All'); };

  return <section className="storeFinder" aria-labelledby="store-finder-title">
    <div className="finderIntro"><p className="eyebrow">Washington State</p><h2 id="store-finder-title">Find your local drop.</h2><p>Search the directory by retailer, city, or address. Listings marked as examples are not confirmed stockists.</p></div>
    <label className="searchField"><Search aria-hidden="true" /><span className="srOnly">Search stores</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search stores or cities" /></label>
    <div className="cityFilters" aria-label="Filter by city">{['All', ...cities].map((item) => <button key={item} aria-pressed={city === item} onClick={() => setCity(item)}>{item}</button>)}</div>
    <p className="resultCount">{filtered.length} {filtered.length === 1 ? 'location' : 'locations'}</p>
    {filtered.length ? <div className="storeGrid">{filtered.map((store) => <article className="storeCard" key={store.id}><MapPin aria-hidden="true" /><div><p className="storeStatus">{store.status === 'demo' ? 'Directory example' : 'Verified retailer'}</p><h3>{store.name}</h3><p>{store.address}<br />{store.city}, WA</p></div></article>)}</div> : <div className="emptyState"><h3>No matches in this drop.</h3><p>Try another city or clear your search.</p><button className="button buttonInk" onClick={reset}>Clear filters</button></div>}
  </section>;
}
