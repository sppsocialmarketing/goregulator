import { describe, expect, it } from 'vitest';
import { navigation } from '@/lib/site';
import { collections, products } from '@/lib/products';
import { retailers, storeCities } from '@/lib/stores';

describe('content data', () => {
  it('includes every public route', () => {
    expect(navigation.map((item) => item.href)).toEqual(['/', '/concentrates', '/vape', '/live-resin', '/disposables', '/stores']);
  });
  it('has valid product records', () => {
    expect(new Set(products.map((product) => product.id)).size).toBe(products.length);
    expect(products.every((product) => product.image.startsWith('/') && product.alt.length > 0)).toBe(true);
    expect(products.every((product) => collections.some((collection) => collection.id === product.collection))).toBe(true);
  });
  it('labels retailer status and sorts cities', () => {
    expect(retailers.every((retailer) => ['demo', 'verified'].includes(retailer.status))).toBe(true);
    expect(storeCities).toEqual([...new Set(storeCities)].sort());
  });
});
