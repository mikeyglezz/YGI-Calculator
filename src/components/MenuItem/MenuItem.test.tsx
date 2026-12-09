import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { renderWithRouter } from '../../test';
import type { MenuItem as MenuItemType } from '../../types';
import { MenuItem } from './MenuItem';

const item: MenuItemType = {
  id: 1,
  name: 'Pizza de prueba',
  price: 25,
  image: 'img/pizza_chica.jpg',
};

describe('MenuItem', () => {
  it('shows the product name and price', () => {
    renderWithRouter(<MenuItem item={item} onAdd={vi.fn()} />);
    expect(screen.getByText('Pizza de prueba')).toBeInTheDocument();
    expect(screen.getByText('25,00 €')).toBeInTheDocument();
  });

  it('calls onAdd with the product when it is clicked', async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    renderWithRouter(<MenuItem item={item} onAdd={onAdd} />);

    await user.click(screen.getByRole('button', { name: /pizza de prueba/i }));

    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith(item);
  });

  it('links to the detail of the product', () => {
    renderWithRouter(<MenuItem item={item} onAdd={vi.fn()} />);
    expect(
      screen.getByRole('link', { name: 'Ver detalle de Pizza de prueba' })
    ).toHaveAttribute('href', '/productos/1');
  });
});
