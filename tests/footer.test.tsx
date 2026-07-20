import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Footer } from '@/components/Footer';

describe('Footer', () => {
  it('contains sitemap and required warning', () => {
    render(<Footer />);
    expect(screen.getByText(/cannabis has intoxicating effects/i)).toBeInTheDocument();
    expect(screen.getByText('WAC 314-55-155(5)')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Concentrates' })).toHaveAttribute('href', '/concentrates');
    expect(screen.getByRole('link', { name: /join the discord/i })).toHaveAttribute('href', 'https://discord.gg/regulator');
  });
});
