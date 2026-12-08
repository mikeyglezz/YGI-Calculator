import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('shows the menu and the order sections', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Menú' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Orden' })).toBeInTheDocument();
  });

  it('shows the 12 products of the menu', () => {
    render(<App />);
    expect(screen.getAllByRole('button', { name: /€/ })).toHaveLength(12);
    expect(
      screen.getByRole('button', { name: /café capuchino/i })
    ).toBeInTheDocument();
  });

  it('adds a product to the order and increases its quantity', async () => {
    const user = userEvent.setup();
    render(<App />);

    const tequila = screen.getByRole('button', { name: /tequila/i });
    await user.click(tequila);
    await user.click(tequila);

    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByText('2 items')).toBeInTheDocument();
    expect(screen.getByText('Tequila - 40,00 €')).toBeInTheDocument();
  });
});
