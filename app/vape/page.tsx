import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { ProductSection } from '@/components/ProductSection';
import { createMetadata } from '@/lib/metadata';

export const metadata: Metadata = createMetadata({
  title: 'Vape',
  description: 'Explore Regulator Classic Collection and Inspired Collection vape artwork.',
  path: '/vape'
});

export default function VapePage() {
  return (
    <>
      <PageHero
        eyebrow="Vape"
        title="Classic Collection and Inspired Collection"
        text="Upload square product artwork into the Classic and Inspired folders and this page will populate automatically."
      />
      <ProductSection
        folder="classic"
        title="Classic Collection"
        text="Use file names like Classic-01.png, Classic-02.png, and Classic-03.png."
      />
      <ProductSection
        folder="inspired"
        title="Inspired Collection"
        text="Use file names like Inspired-01.png, Inspired-02.png, and Inspired-03.png."
      />
    </>
  );
}
