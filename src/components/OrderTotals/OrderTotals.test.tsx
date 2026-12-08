import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { OrderTotals } from './OrderTotals';

describe('OrderTotals', () => {
  it('shows the summary title and the total', () => {
    render(<OrderTotals />);
    expect(
      screen.getByRole('heading', { name: 'Resumen' })
    ).toBeInTheDocument();
    expect(screen.getByText('Total a pagar')).toBeInTheDocument();
  });

  it('shows the buttons to empty and pay the order', () => {
    render(<OrderTotals />);
    expect(
      screen.getByRole('button', { name: 'Vaciar Orden' })
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pagar' })).toBeInTheDocument();
  });
});
