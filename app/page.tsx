import { Showroom } from '@/components/Showroom';
import { collections, type CollectionId } from '@/lib/showroom';

export default async function Home({ searchParams }: { searchParams: Promise<{ collection?: string | string[] }> }) {
  const { collection } = await searchParams;
  const initialCollection = typeof collection === 'string' && Object.hasOwn(collections, collection)
    ? collection as CollectionId
    : 'classic';
  return <Showroom initialCollection={initialCollection} />;
}
