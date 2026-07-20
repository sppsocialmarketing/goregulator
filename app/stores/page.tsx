import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { StoreFinder } from '@/components/StoreFinder';
import { retailers } from '@/lib/stores';
export const metadata: Metadata = { title: 'Store Finder', description: 'Find Regulator cannabis retailers across Washington State.' };
export default function StoresPage() { return <><PageHero eyebrow="Washington only" title="FIND REGULATOR IN THE WILD." body="Search our retailer directory and track down your next drop." accent="acid" /><div className="section"><StoreFinder retailers={retailers} /></div></>; }
