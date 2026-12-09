import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';
import { OrderProvider } from './context';
import { menuItems } from './data/db';
import { ORDER_STORAGE_KEY } from './hooks';

/** Renders the app inside its OrderProvider, as main.tsx does. */
const renderApp = () => render(<App />, { wrapper: OrderProvider });

describe('App', () => {
  it('shows the menu and the order sections', () => {
    renderApp();
    expect(screen.getByRole('heading', { name: 'Menú' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Orden' })).toBeInTheDocument();
  });

  it('shows the 12 products of the menu', () => {
    renderApp();
    expect(screen.getAllByRole('button', { name: /€/ })).toHaveLength(12);
    expect(
      screen.getByRole('button', { name: /café capuchino/i })
    ).toBeInTheDocument();
  });

  it('adds a product to the order and increases its quantity', async () => {
    const user = userEvent.setup();
    renderApp();

    const tequila = screen.getByRole('button', { name: /tequila/i });
    await user.click(tequila);
    await user.click(tequila);

    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(screen.getByText('2 items')).toBeInTheDocument();
    expect(screen.getByText('Tequila - 40,00 €')).toBeInTheDocument();
  });

  it('adds products, chooses a tip and shows the total', async () => {
    const user = userEvent.setup();
    renderApp();

    const pizza = screen.getByRole('button', {
      name: /pizza a la leña chica/i,
    });
    await user.click(pizza);
    await user.click(pizza);
    await user.click(screen.getByRole('button', { name: /rib eye 800g/i }));
    await user.click(screen.getByRole('button', { name: /tequila/i }));
    await user.click(screen.getByRole('button', { name: '20 %' }));

    // 2 × 30 + 100 + 40 = 200; 20 % of 200 = 40; 200 + 40 = 240
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
    expect(screen.getByText('4 items')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '20 %' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(screen.getByText('200,00 €')).toBeInTheDocument();
    expect(screen.getByText('240,00 €')).toBeInTheDocument();
  });

  it('applies a custom tip written by the customer', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: /tequila/i }));
    await user.type(screen.getByLabelText('Otro porcentaje'), '15');

    // 15 % of 40 = 6; 40 + 6 = 46
    expect(screen.getByText('6,00 €')).toBeInTheDocument();
    expect(screen.getByText('46,00 €')).toBeInTheDocument();
  });

  it('changes quantities, removes a line and clears the order', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: /tequila/i }));
    await user.click(screen.getByRole('button', { name: /rib eye 800g/i }));

    await user.click(
      screen.getByRole('button', { name: 'Añadir una unidad de Tequila' })
    );
    expect(screen.getByText('3 items')).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: 'Quitar una unidad de Tequila' })
    );
    expect(screen.getByText('2 items')).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: 'Eliminar Rib Eye 800g de la orden' })
    );
    expect(screen.getAllByRole('listitem')).toHaveLength(1);

    await user.click(screen.getByRole('button', { name: 'Vaciar Orden' }));
    expect(screen.getByText('Tu orden está vacía')).toBeInTheDocument();
  });

  it('pays the order and shows the paid total', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getByRole('button', { name: /rib eye 800g/i }));
    await user.click(screen.getByRole('button', { name: '10 %' }));
    await user.click(screen.getByRole('button', { name: 'Pagar' }));

    expect(
      screen.getByText('Pedido realizado. Total pagado: 110,00 €')
    ).toBeInTheDocument();
    expect(screen.getByText('Tu orden está vacía')).toBeInTheDocument();
  });

  it('restores the order from localStorage on load', () => {
    localStorage.setItem(
      ORDER_STORAGE_KEY,
      JSON.stringify([{ ...menuItems[8], quantity: 2 }])
    );

    renderApp();

    expect(screen.getByText('Tequila - 40,00 €')).toBeInTheDocument();
    expect(screen.getByText('2 items')).toBeInTheDocument();
  });
});
