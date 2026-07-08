import { ProductGrid } from './ProductGrid';
import { getProductImages } from '@/lib/products';

export function ProductSection({ folder, title, text }: { folder: string; title: string; text: string }) {
  const images = getProductImages(folder);

  return (
    <section className="section productSection">
      <div className="sectionHeader">
        <p className="eyebrow">Product artwork</p>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      <ProductGrid images={images} label={folder} />
    </section>
  );
}
