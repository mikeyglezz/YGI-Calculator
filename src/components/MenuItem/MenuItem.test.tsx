import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { MenuItem as MenuItemType } from '../../types';
import { MenuItem } from './MenuItem';

const item: MenuItemType = {
  id: 1,
  name: 'Pizza de prueba',
  price: 25,
  image: 'pizza_chica',
};

describe('MenuItem', () => {
  it('shows the product name and price', () => {
    render(<MenuItem item={item} />);
    expect(screen.getByText('Pizza de prueba')).toBeInTheDocument();
    expect(screen.getByText('25,00 €')).toBeInTheDocument();
  });

  it('shows the product as a button to add it to the order', () => {
    render(<MenuItem item={item} />);
    expect(
      screen.getByRole('button', { name: /pizza de prueba/i })
    ).toBeInTheDocument();
  });
});
