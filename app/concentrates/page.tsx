import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { ProductSection } from '@/components/ProductSection';
import { getCollection, getProductsByCollection } from '@/lib/products';
export const metadata: Metadata = { title: 'Concentrates', description: 'Explore Regulator cannabis concentrates in Washington.' };
export default function ConcentratesPage() { const item = getCollection('concentrates'); return <><PageHero eyebrow="High impact // fair price" title="GET TO THE POINT." body="Clean concentrates with the potency you want and none of the premium-price theater." accent="orange" /><ProductSection id="concentrates" eyebrow={item.eyebrow} title={item.name} body={item.description} products={getProductsByCollection('concentrates')} /></>; }
