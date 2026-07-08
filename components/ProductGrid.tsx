import Image from 'next/image';
import type { ProductImage } from '@/lib/products';

export function ProductGrid({ images, label }: { images: ProductImage[]; label: string }) {
  if (images.length === 0) {
    return (
      <div className="emptyGrid">
        <p className="eyebrow">Image folder ready</p>
        <h3>No {label} artwork uploaded yet.</h3>
        <p>
          Add 1:1 product photos to <code>public/products/{label}</code>. They will appear here after deploy.
        </p>
      </div>
    );
  }

  return (
    <div className="productGrid">
      {images.map((image) => (
        <article className="productCard" key={image.src}>
          <div className="productImageWrap">
            <Image src={image.src} alt={image.name} fill sizes="(max-width: 768px) 100vw, 33vw" />
          </div>
          <h3>{image.name}</h3>
        </article>
      ))}
    </div>
  );
}
