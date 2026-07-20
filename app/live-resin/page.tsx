import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { ProductSection } from '@/components/ProductSection';
import { getCollection, getProductsByCollection } from '@/lib/products';
export const metadata: Metadata = { title: 'Live Resin', description: 'Explore full-flavor Regulator live resin products.' };
export default function LiveResinPage() { const item = getCollection('live-resin'); return <><PageHero eyebrow="Full spectrum // full volume" title="KEEP THE PLANT IN THE PICTURE." body="Fresh character, loud profiles, and a session that tastes like it should." accent="pink" /><ProductSection id="live-resin" eyebrow={item.eyebrow} title={item.name} body={item.description} products={getProductsByCollection('live-resin')} /></>; }
