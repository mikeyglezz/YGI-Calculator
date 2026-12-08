import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { OrderItem } from '../../types';
import { OrderContents } from './OrderContents';

const order: OrderItem[] = [
  {
    id: 1,
    name: 'Pizza de prueba',
    price: 25,
    image: 'pizza_chica',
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

describe('OrderContents', () => {
  it('shows the empty order message', () => {
    render(<OrderContents order={[]} />);
    expect(screen.getByRole('heading', { name: 'Orden' })).toBeInTheDocument();
    expect(screen.getByText('0 items')).toBeInTheDocument();
    expect(screen.getByText('Tu orden está vacía')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('shows a line for each product and counts the units', () => {
    render(<OrderContents order={order} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Pizza de prueba - 25,00 €')).toBeInTheDocument();
    expect(screen.getByText('50,00 €')).toBeInTheDocument();
    expect(screen.getByText('3 items')).toBeInTheDocument();
    expect(
      screen.getByRole('button', {
        name: 'Eliminar Pizza de prueba de la orden',
      })
    ).toBeInTheDocument();
  });
});
