import fs from 'fs';
import path from 'path';

export type ProductImage = {
  src: string;
  name: string;
};

const allowedExtensions = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif']);

export function getProductImages(folder: string): ProductImage[] {
  const dir = path.join(process.cwd(), 'public', 'products', folder);

  try {
    if (!fs.existsSync(dir)) return [];

    return fs
      .readdirSync(dir)
      .filter((file) => allowedExtensions.has(path.extname(file).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((file) => ({
        src: `/products/${folder}/${file}`,
        name: file
          .replace(/\.[^/.]+$/, '')
          .replace(/[-_]/g, ' ')
          .replace(/\b\w/g, (char) => char.toUpperCase())
      }));
  } catch {
    return [];
  }
}
