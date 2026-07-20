import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { ProductSection } from '@/components/ProductSection';
import { getCollection, getProductsByCollection } from '@/lib/products';

export const metadata: Metadata = { title: 'Vape Collections', description: 'Explore Regulator Classic and Inspired vape collections.' };
export default function VapePage() { const classic = getCollection('classic'); const inspired = getCollection('inspired'); return <><PageHero eyebrow="Classic // Inspired" title="VAPE WITHOUT THE VELVET ROPE." body="Reliable hardware. Loud flavor. Two collections built for however you regulate." accent="acid" /><ProductSection id="classic" eyebrow={classic.eyebrow} title={classic.name} body={classic.description} products={getProductsByCollection('classic')} /><ProductSection id="inspired" eyebrow={inspired.eyebrow} title={inspired.name} body={inspired.description} products={getProductsByCollection('inspired')} /></>; }
