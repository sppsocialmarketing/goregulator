import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { ProductSection } from '@/components/ProductSection';
import { createMetadata } from '@/lib/metadata';

export const metadata: Metadata = createMetadata({
  title: 'Live Resin',
  description: 'Regulator live resin artwork and product gallery.',
  path: '/live-resin'
});

export default function LiveResinPage() {
  return (
    <>
      <PageHero
        eyebrow="Live Resin"
        title="Live resin product artwork, ready for retail browsing."
        text="Upload 1:1 square product images to public/products/live-resin."
      />
      <ProductSection
        folder="live-resin"
        title="Live Resin"
        text="Use file names like Live Resin-01.png, Live Resin-02.png, and Live Resin-03.png."
      />
    </>
  );
}
