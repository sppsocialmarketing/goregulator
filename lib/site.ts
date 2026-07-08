import fs from 'fs';
import path from 'path';

export const site = {
  name: 'Regulator',
  logoPath: '/brand/regulator-logo.svg',
  url: 'https://goregulator.com',
  description:
    'Regulator is a Washington State cannabis brand offering vapes and concentrates built around quality, access, and value.',
  discordUrl: 'https://discord.gg/regulator'
};

export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/vape', label: 'Vape' },
  { href: '/concentrates', label: 'Concentrates' },
  { href: '/live-resin', label: 'Live Resin' },
  { href: '/disposables', label: 'Disposables' },
  { href: '/stores', label: 'Store Finder' }
];

export const disclaimer =
  'Cannabis has intoxicating effects and may be habit forming. Cannabis can impair concentration, coordination, and judgment. Do not operate a vehicle or machinery under the influence of this drug. There may be health risks associated with consumption of this product. For use only by adults twenty-one and older. Keep out of the reach of children. Cannabis products may be purchased by persons twenty-one years of age or older. WAC 314-55-155(5)';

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

export const stores = [
  {
    name: 'PRC Arlington',
    city: 'Arlington',
    region: 'North Sound',
    address: '5200 172nd St NE, Arlington, WA',
    products: ['Vape', 'Concentrates', 'Disposables']
  },
  {
    name: 'Cannablyss',
    city: 'Lake Stevens',
    region: 'North Sound',
    address: 'Lake Stevens, WA',
    products: ['Vape', 'Live Resin']
  },
  {
    name: 'Kemps Cannabis',
    city: 'Seattle',
    region: 'Seattle',
    address: 'Seattle, WA',
    products: ['Vape', 'Concentrates']
  },
  {
    name: 'Legal Marijuana Superstore',
    city: 'Port Orchard',
    region: 'Kitsap',
    address: 'Port Orchard, WA',
    products: ['Vape', 'Disposables']
  },
  {
    name: 'Clear Choice 72nd',
    city: 'Tacoma',
    region: 'Tacoma',
    address: 'Tacoma, WA',
    products: ['Concentrates', 'Live Resin']
  },
  {
    name: 'Cannabis Super Store',
    city: 'Cle Elum',
    region: 'Central WA',
    address: 'Cle Elum, WA',
    phone: '(509) 674-5356',
    products: ['Vape', 'Concentrates', 'Disposables']
  }
];
