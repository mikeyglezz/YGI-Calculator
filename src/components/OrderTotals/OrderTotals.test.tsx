import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { OrderItem } from '../../types';
import { OrderTotals } from './OrderTotals';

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

const renderOrderTotals = (
  items: OrderItem[] = [],
  tip = 0,
  paidTotal: number | null = null
) => {
  const handlers = { onClear: vi.fn(), onPay: vi.fn() };
  render(
    <OrderTotals order={items} tip={tip} paidTotal={paidTotal} {...handlers} />
  );
  return handlers;
};

describe('OrderTotals', () => {
  it('shows zero and disables the buttons when the order is empty', () => {
    renderOrderTotals();
    expect(
      screen.getByRole('heading', { name: 'Resumen' })
    ).toBeInTheDocument();
    expect(screen.getAllByText('0,00 €')).toHaveLength(3);
    expect(screen.getByRole('button', { name: 'Vaciar Orden' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Pagar' })).toBeDisabled();
  });

  it('calculates the subtotal, the tip and the total', () => {
    // 2 × 25 + 10 = 60; 20 % of 60 = 12; 60 + 12 = 72
    renderOrderTotals(order, 0.2);
    expect(screen.getByText('60,00 €')).toBeInTheDocument();
    expect(screen.getByText('12,00 €')).toBeInTheDocument();
    expect(screen.getByText('72,00 €')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Vaciar Orden' })).toBeEnabled();
    expect(screen.getByRole('button', { name: 'Pagar' })).toBeEnabled();
  });

  it('calls onClear when the clear button is clicked', async () => {
    const user = userEvent.setup();
    const { onClear } = renderOrderTotals(order);

    await user.click(screen.getByRole('button', { name: 'Vaciar Orden' }));

    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it('calls onPay with the total when the pay button is clicked', async () => {
    const user = userEvent.setup();
    const { onPay } = renderOrderTotals(order, 0.2);

    await user.click(screen.getByRole('button', { name: 'Pagar' }));

    expect(onPay).toHaveBeenCalledWith(72);
  });

  it('shows the paid message', () => {
    renderOrderTotals([], 0, 72);
    expect(
      screen.getByText('Pedido realizado. Total pagado: 72,00 €')
    ).toBeInTheDocument();
  });
});
