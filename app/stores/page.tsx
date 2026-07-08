import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { StoreFinder } from '@/components/StoreFinder';
import { createMetadata } from '@/lib/metadata';

export const metadata: Metadata = createMetadata({
  title: 'Store Finder',
  description: 'Find Washington retailers carrying Regulator vapes, concentrates, live resin, and disposables.',
  path: '/stores'
});

export default function StoresPage() {
  return (
    <>
      <PageHero
        eyebrow="Store Finder"
        title="Find Regulator products in Washington."
        text="Search stores by region, city, name, or product category."
      />
      <StoreFinder />
    </>
  );
}
