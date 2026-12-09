import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { MAX_ITEMS } from '../../hooks';
import type { OrderItem } from '../../types';
import { OrderContents } from './OrderContents';

const order: OrderItem[] = [
  {
    id: 1,
    name: 'Pizza de prueba',
    price: 25,
    image: 'img/pizza_chica.jpg',
    quantity: 2,
  },
  {
    id: 2,
    name: 'Zumo de prueba',
    price: 10,
    image: 'jugo_naranja',
    quantity: 1,
  },
];

const renderOrderContents = (items: OrderItem[] = []) => {
  const handlers = {
    onIncrease: vi.fn(),
    onDecrease: vi.fn(),
    onRemove: vi.fn(),
  };
  render(<OrderContents order={items} {...handlers} />);
  return handlers;
};

describe('OrderContents', () => {
  it('shows the empty order message', () => {
    renderOrderContents();
    expect(screen.getByRole('heading', { name: 'Orden' })).toBeInTheDocument();
    expect(screen.getByText('0 items')).toBeInTheDocument();
    expect(screen.getByText('Tu orden está vacía')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('shows a line for each product and counts the units', () => {
    renderOrderContents(order);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Pizza de prueba - 25,00 €')).toBeInTheDocument();
    expect(screen.getByText('50,00 €')).toBeInTheDocument();
    expect(screen.getByText('3 items')).toBeInTheDocument();
  });

  it('calls the handlers with the id of the product', async () => {
    const user = userEvent.setup();
    const { onIncrease, onDecrease, onRemove } = renderOrderContents(order);

    await user.click(
      screen.getByRole('button', {
        name: 'Añadir una unidad de Pizza de prueba',
      })
    );
    await user.click(
      screen.getByRole('button', {
        name: 'Quitar una unidad de Pizza de prueba',
      })
    );
    await user.click(
      screen.getByRole('button', {
        name: 'Eliminar Pizza de prueba de la orden',
      })
    );

    expect(onIncrease).toHaveBeenCalledWith(1);
    expect(onDecrease).toHaveBeenCalledWith(1);
    expect(onRemove).toHaveBeenCalledWith(1);
  });

  it('disables the decrease button at the minimum quantity', () => {
    renderOrderContents(order);
    expect(
      screen.getByRole('button', {
        name: 'Quitar una unidad de Zumo de prueba',
      })
    ).toBeDisabled();
  });

  it('disables the increase button at the maximum quantity', () => {
    renderOrderContents([{ ...order[0], quantity: MAX_ITEMS }]);
    expect(
      screen.getByRole('button', {
        name: 'Añadir una unidad de Pizza de prueba',
      })
    ).toBeDisabled();
  });
});
