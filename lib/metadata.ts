import type { Metadata } from 'next';
import { site } from './site';

export function createMetadata({
  title,
  description,
  path = ''
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = `${site.url}${path}`;

  return {
    title: `${title} | ${site.name}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      siteName: site.name,
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${site.name}`,
      description
    }
  };
}
