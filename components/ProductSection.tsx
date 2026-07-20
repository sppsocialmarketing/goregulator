import type { Product } from '@/lib/products';
import { ProductGrid } from './ProductGrid';

export function ProductSection({ id, eyebrow, title, body, products }: { id: string; eyebrow: string; title: string; body: string; products: Product[] }) {
  return <section className="section productSection" id={id}><header className="sectionHeader"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2><p>{body}</p></header><ProductGrid products={products} /></section>;
}
