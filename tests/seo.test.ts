import { describe, expect, it } from 'vitest';
import sitemap from '@/app/sitemap';
import robots from '@/app/robots';

describe('SEO routes', () => {
  it('lists the canonical showroom and omits redirected routes', () => {
    expect(sitemap()).toEqual([{ url: 'https://goregulator.com' }]);
  });
  it('points robots at sitemap.xml', () => {
    expect(robots().sitemap).toMatch(/\/sitemap\.xml$/);
  });
});
