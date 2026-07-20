export type Retailer = {
  id: string;
  name: string;
  address: string;
  city: string;
  region: 'Washington';
  status: 'demo' | 'verified';
};

export const retailers: Retailer[] = [
  { id: 'seattle-example', name: 'Seattle Retailer', address: 'Address coming soon', city: 'Seattle', region: 'Washington', status: 'demo' },
  { id: 'tacoma-example', name: 'Tacoma Retailer', address: 'Address coming soon', city: 'Tacoma', region: 'Washington', status: 'demo' },
  { id: 'spokane-example', name: 'Spokane Retailer', address: 'Address coming soon', city: 'Spokane', region: 'Washington', status: 'demo' },
  { id: 'olympia-example', name: 'Olympia Retailer', address: 'Address coming soon', city: 'Olympia', region: 'Washington', status: 'demo' }
];

export const storeCities = [...new Set(retailers.map((retailer) => retailer.city))].sort();
