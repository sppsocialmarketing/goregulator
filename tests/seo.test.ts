import { describe, expect, it } from 'vitest';
import sitemap from '@/app/sitemap';
import robots from '@/app/robots';

describe('SEO routes', () => {
  it('lists every route once', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(new Set(urls).size).toBe(6);
    expect(urls.some((url) => url.endsWith('/stores'))).toBe(true);
  });
  it('points robots at sitemap.xml', () => {
    expect(robots().sitemap).toMatch(/\/sitemap\.xml$/);
  });
});
