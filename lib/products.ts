export type ProductCollectionId = 'classic' | 'inspired' | 'live-resin' | 'disposables' | 'concentrates';

export type Product = {
  id: string;
  name: string;
  collection: ProductCollectionId;
  image: string;
  alt: string;
  description?: string;
};

export type ProductCollection = {
  id: ProductCollectionId;
  name: string;
  eyebrow: string;
  description: string;
};

export const collections: ProductCollection[] = [
  { id: 'classic', name: 'Classic Collection', eyebrow: 'The originals', description: 'Straightforward favorites. No filler, no fuss.' },
  { id: 'inspired', name: 'Inspired Collection', eyebrow: 'Flavor turned up', description: 'Loud profiles and artwork built to stand out.' },
  { id: 'live-resin', name: 'Live Resin', eyebrow: 'Fresh by nature', description: 'Full-spectrum flavor from plant to pull.' },
  { id: 'disposables', name: 'Disposables', eyebrow: 'Grab. Go. Regulate.', description: 'Big flavor in a pocket-ready format.' },
  { id: 'concentrates', name: 'Concentrates', eyebrow: 'Dial it in', description: 'Clean, potent concentrates at a price that makes sense.' }
];

const inspired = ['Banana OG', 'Captain Krunch', 'Cherry Koffee', 'Guava Gelato', 'Purple Cheesecake', 'Purple Pineapple', 'strawberry tangie', 'Tropical Haze', 'White Runtz'];
const disposables = ['Blue Razz', 'Grape Slurpeez', 'Peach Ringz', 'Pink Lemonade', 'Rainbow Belts', 'Strawberry Burst'];

const createProduct = (name: string, collection: ProductCollectionId): Product => ({
  id: `${collection}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
  name: name.replace(/^strawberry/, 'Strawberry'),
  collection,
  image: `/products/${collection}/${name}.png`,
  alt: `${name} Regulator ${collection.replace('-', ' ')} package artwork`
});

export const products: Product[] = [
  ...inspired.map((name) => createProduct(name, 'inspired')),
  ...disposables.map((name) => createProduct(name, 'disposables'))
];

export function getProductsByCollection(id: ProductCollectionId) {
  return products.filter((product) => product.collection === id);
}

export function getCollection(id: ProductCollectionId) {
  return collections.find((collection) => collection.id === id)!;
}
