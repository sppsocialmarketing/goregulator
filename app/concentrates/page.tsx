import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { ProductSection } from '@/components/ProductSection';
import { createMetadata } from '@/lib/metadata';

export const metadata: Metadata = createMetadata({
  title: 'Concentrates',
  description: 'Explore Regulator concentrates with clean product artwork galleries.',
  path: '/concentrates'
});

export default function ConcentratesPage() {
  return (
    <>
      <PageHero
        eyebrow="Concentrates"
        title="High-value concentrates with clean, compliant presentation."
        text="Add 1:1 artwork to the concentrates folder and the gallery builds itself on deploy."
      />
      <ProductSection
        folder="concentrates"
        title="Concentrates"
        text="Use file names like Concentrates-01.png, Concentrates-02.png, and Concentrates-03.png."
      />
    </>
  );
}
