import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { AgeGate } from '@/components/AgeGate';

describe('AgeGate', () => {
  it('stores approval and dismisses', async () => {
    const user = userEvent.setup();
    render(<AgeGate />);
    expect(await screen.findByRole('dialog', { name: /are you 21/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /^yes/i }));
    expect(localStorage.getItem('regulator-age-confirmed')).toBe('yes');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
  it('denies entry after No', async () => {
    const user = userEvent.setup();
    render(<AgeGate />);
    await user.click(await screen.findByRole('button', { name: /^no/i }));
    expect(screen.getByText(/access denied/i)).toBeInTheDocument();
  });
});
