export type Strain = {
  id: string;
  name: string;
  classification: 'Sativa' | 'Indica' | 'Hybrid';
};

export type CollectionId = 'classic' | 'inspired' | 'limited-edition' | 'sugar-wax';

// Strain names and classifications are transcribed from the supplied packaging.
// Each id matches the filename under public/showroom/<collection>/.
export const collections: Record<CollectionId, { name: string; description?: string; strains: Strain[] }> = {
  classic: {
    name: 'Classic',
    description: 'True to plant taste',
    strains: [
      { id: 'acapulco-haze', name: 'Acapulco Haze', classification: 'Sativa' },
      { id: 'amnesia-haze', name: 'Amnesia Haze', classification: 'Sativa' },
      { id: 'berry-gelato', name: 'Berry Gelato', classification: 'Hybrid' },
      { id: 'blue-dream', name: 'Blue Dream', classification: 'Hybrid' },
      { id: 'colombian-gold', name: 'Colombian Gold', classification: 'Sativa' },
      { id: 'granddaddy-purple', name: 'Granddaddy Purple', classification: 'Indica' },
      { id: 'green-crack', name: 'Green Crack', classification: 'Sativa' },
      { id: 'jack-herer', name: 'Jack Herer', classification: 'Sativa' },
      { id: 'king-louie-xiii', name: 'King Louie XIII', classification: 'Indica' },
      { id: 'lemon-skunk', name: 'Lemon Skunk', classification: 'Sativa' },
      { id: 'northern-lights', name: 'Northern Lights', classification: 'Indica' },
      { id: 'og-kush', name: 'OG Kush', classification: 'Hybrid' },
      { id: 'permanent-marker', name: 'Permanent Marker', classification: 'Hybrid' },
      { id: 'pineapple-express', name: 'Pineapple Express', classification: 'Hybrid' },
      { id: 'pineapple-super-silver-haze', name: 'Pineapple Super Silver Haze', classification: 'Sativa' },
      { id: 'platinum-og', name: 'Platinum OG', classification: 'Indica' },
      { id: 'purple-punch', name: 'Purple Punch', classification: 'Indica' },
      { id: 'sour-diesel', name: 'Sour Diesel', classification: 'Sativa' },
      { id: 'super-boof', name: 'Super Boof', classification: 'Hybrid' },
      { id: 'wedding-cake', name: 'Wedding Cake', classification: 'Hybrid' },
    ],
  },
  inspired: {
    name: 'Inspired',
    description: 'Flavor-forward',
    strains: [
      { id: 'banana-og', name: 'Banana OG', classification: 'Hybrid' },
      { id: 'blackberry-kush', name: 'Blackberry Kush', classification: 'Indica' },
      { id: 'blueberry-cookies', name: 'Blueberry Cookies', classification: 'Hybrid' },
      { id: 'grape-soda', name: 'Grape Soda', classification: 'Indica' },
      { id: 'guava-jelly', name: 'Guava Jelly', classification: 'Sativa' },
      { id: 'hawaiian-shave-ice', name: 'Hawaiian Shave Ice', classification: 'Sativa' },
      { id: 'peach', name: 'Peach', classification: 'Hybrid' },
      { id: 'pineapple-orange-soda', name: 'Pineapple Orange Soda', classification: 'Sativa' },
      { id: 'strawberry-shortcake', name: 'Strawberry Shortcake', classification: 'Indica' },
      { id: 'tigers-blood', name: 'Tiger’s Blood', classification: 'Indica' },
      { id: 'tropicana-cherry', name: 'Tropicana Cherry', classification: 'Hybrid' },
      { id: 'watermelon-kush', name: 'Watermelon Kush', classification: 'Indica' },
      { id: 'wenatchee-apple', name: 'Wenatchee Apple', classification: 'Indica' },
      { id: 'zhirley-temple', name: 'Zhirley Temple', classification: 'Hybrid' },
    ],
  },
  'limited-edition': { name: 'Limited Edition', strains: [] },
  'sugar-wax': { name: 'Sugar Wax', strains: [] },
};

export const vapeCollections = ['classic', 'inspired', 'limited-edition'] as const;
