'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Product } from '@/lib/products';

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [failed, setFailed] = useState(false);
  return (
    <article className="productCard">
      <div className="productVisual">
        <span className="productNumber">{String(index + 1).padStart(2, '0')}</span>
        {failed ? (
          <div className="imageFallback"><span>R//</span><strong>Artwork coming soon</strong></div>
        ) : (
          <Image src={product.image} alt={product.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" loading="lazy" onError={() => setFailed(true)} />
        )}
      </div>
      <div className="productMeta"><p>{product.collection.replace('-', ' ')}</p><h3>{product.name}</h3></div>
    </article>
  );
}

export function ProductGrid({ products, emptyTitle = 'Artwork dropping soon', emptyBody = 'Check back for the next Regulator release.' }: { products: Product[]; emptyTitle?: string; emptyBody?: string }) {
  if (!products.length) return <div className="emptyState"><span>R//</span><h3>{emptyTitle}</h3><p>{emptyBody}</p></div>;
  return <div className="productGrid">{products.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>;
}
