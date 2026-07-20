import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProductGrid } from '@/components/ProductGrid';

describe('ProductGrid', () => {
  it('renders artwork and handles failed images', () => {
    render(<ProductGrid products={[{ id: 'one', name: 'Test Drop', collection: 'classic', image: '/bad.png', alt: 'Test artwork' }]} />);
    expect(screen.getByAltText('Test artwork')).toHaveAttribute('loading', 'lazy');
    fireEvent.error(screen.getByAltText('Test artwork'));
    expect(screen.getByText(/artwork coming soon/i)).toBeInTheDocument();
  });
  it('renders a useful empty state', () => {
    render(<ProductGrid products={[]} emptyTitle="New work incoming" emptyBody="Artwork dropping soon." />);
    expect(screen.getByText('New work incoming')).toBeInTheDocument();
  });
});
