import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { StoreFinder } from '@/components/StoreFinder';
import type { Retailer } from '@/lib/stores';

const stores: Retailer[] = [
  { id: 'a', name: 'North Shop', address: '1 Pine St', city: 'Seattle', region: 'Washington', status: 'demo' },
  { id: 'b', name: 'South Shop', address: '2 Oak St', city: 'Tacoma', region: 'Washington', status: 'verified' }
];

describe('StoreFinder', () => {
  it('filters by search and city and can reset', async () => {
    const user = userEvent.setup();
    render(<StoreFinder retailers={stores} />);
    await user.type(screen.getByRole('searchbox'), 'north');
    expect(screen.getByText('North Shop')).toBeInTheDocument();
    expect(screen.queryByText('South Shop')).not.toBeInTheDocument();
    await user.clear(screen.getByRole('searchbox'));
    await user.click(screen.getByRole('button', { name: 'Tacoma' }));
    expect(screen.getByText('South Shop')).toBeInTheDocument();
    await user.type(screen.getByRole('searchbox'), 'missing');
    await user.click(screen.getByRole('button', { name: /clear filters/i }));
    expect(screen.getByText('North Shop')).toBeInTheDocument();
  });
  it('marks sample directory entries', () => {
    render(<StoreFinder retailers={stores} />);
    expect(screen.getByText(/directory example/i)).toBeInTheDocument();
  });
});
