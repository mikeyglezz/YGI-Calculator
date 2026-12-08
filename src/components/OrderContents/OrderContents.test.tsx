import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { OrderContents } from './OrderContents';

describe('OrderContents', () => {
  it('shows the title and the item counter', () => {
    render(<OrderContents />);
    expect(screen.getByRole('heading', { name: 'Orden' })).toBeInTheDocument();
    expect(screen.getByText('0 items')).toBeInTheDocument();
  });

  it('shows the empty order message', () => {
    render(<OrderContents />);
    expect(screen.getByText('Tu orden está vacía')).toBeInTheDocument();
    expect(
      screen.getByText('Añade productos desde el menú')
    ).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });
});
