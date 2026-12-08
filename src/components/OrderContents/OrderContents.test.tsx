import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { OrderContents } from './OrderContents';

describe('OrderContents', () => {
  it('shows the title and the item counter', () => {
    render(<OrderContents />);
    expect(screen.getByRole('heading', { name: 'Orden' })).toBeInTheDocument();
    expect(screen.getByText('2 items')).toBeInTheDocument();
  });

  it('shows the order line and the remove button', () => {
    render(<OrderContents />);
    expect(
      screen.getByText('Pizza a la Leña Chica - 30,00 €')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', {
        name: 'Eliminar Pizza a la Leña Chica de la orden',
      })
    ).toBeInTheDocument();
  });
});
