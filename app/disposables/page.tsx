import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { ProductSection } from '@/components/ProductSection';
import { createMetadata } from '@/lib/metadata';

export const metadata: Metadata = createMetadata({
  title: 'Disposables',
  description: 'Explore Regulator disposable product artwork and gallery.',
  path: '/disposables'
});

export default function DisposablesPage() {
  return (
    <>
      <PageHero
        eyebrow="Disposables"
        title="Smooth disposables with bold flavor-forward artwork."
        text="Drop disposable product images into the disposables folder and they will appear here."
      />
      <ProductSection
        folder="disposables"
        title="Disposables"
        text="Use file names like Disposables-01.png, Disposables-02.png, and Disposables-03.png."
      />
    </>
  );
}
