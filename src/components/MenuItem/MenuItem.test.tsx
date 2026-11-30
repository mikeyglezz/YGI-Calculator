import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MenuItem } from './MenuItem';

describe('MenuItem', () => {
  it('shows the product name and price', () => {
    render(<MenuItem />);
    expect(screen.getByText('Pizza a la Leña Chica')).toBeInTheDocument();
    expect(screen.getByText('30,00 €')).toBeInTheDocument();
  });

  it('shows the product as a button to add it to the order', () => {
    render(<MenuItem />);
    expect(
      screen.getByRole('button', { name: /pizza a la leña chica/i })
    ).toBeInTheDocument();
  });
});
