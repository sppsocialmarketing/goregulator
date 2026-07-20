import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { ProductSection } from '@/components/ProductSection';
import { getCollection, getProductsByCollection } from '@/lib/products';
export const metadata: Metadata = { title: 'Disposables', description: 'Explore Regulator disposable vapes in Washington.' };
export default function DisposablesPage() { const item = getCollection('disposables'); return <><PageHero eyebrow="Zero setup // maximum flavor" title="OPEN. PULL. PROCEED." body="Pocket-ready hardware built to deliver a smooth pull and a seriously big cloud." accent="orange" /><ProductSection id="disposables" eyebrow={item.eyebrow} title={item.name} body={item.description} products={getProductsByCollection('disposables')} /></>; }
