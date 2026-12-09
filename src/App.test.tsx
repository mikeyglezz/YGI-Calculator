import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { menuItems } from './data/db';
import { ORDER_STORAGE_KEY } from './hooks';

import { renderApp } from './test';

/** The lines of the order, without the items of the header menu. */
const orderLines = () =>
  within(screen.getByRole('region', { name: 'Orden' })).getAllByRole(
    'listitem'
  );

/** Opens the app at the menu and waits until its loader has finished. */
const renderMenu = async () => {
  renderApp('/');
  await screen.findByRole('heading', { name: 'Menú' });
};

describe('App', () => {
  it('shows a loading message until the menu arrives', async () => {
    renderApp('/');

    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
    expect(
      await screen.findByRole('heading', { name: 'Menú' })
    ).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('shows the menu and the order sections', async () => {
    await renderMenu();
    expect(screen.getByRole('heading', { name: 'Menú' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Orden' })).toBeInTheDocument();
  });

  it('shows the 12 products of the menu', async () => {
    await renderMenu();
    expect(screen.getAllByRole('button', { name: /€/ })).toHaveLength(12);
    expect(
      screen.getByRole('button', { name: /café capuchino/i })
    ).toBeInTheDocument();
  });

  it('adds a product to the order and increases its quantity', async () => {
    const user = userEvent.setup();
    await renderMenu();

    const tequila = screen.getByRole('button', { name: /tequila/i });
    await user.click(tequila);
    await user.click(tequila);

    expect(orderLines()).toHaveLength(1);
    expect(screen.getByText('2 items')).toBeInTheDocument();
    expect(screen.getByText('Tequila - 40,00 €')).toBeInTheDocument();
  });

  it('adds products, chooses a tip and shows the total', async () => {
    const user = userEvent.setup();
    await renderMenu();

    const pizza = screen.getByRole('button', {
      name: /pizza a la leña chica/i,
    });
    await user.click(pizza);
    await user.click(pizza);
    await user.click(screen.getByRole('button', { name: /rib eye 800g/i }));
    await user.click(screen.getByRole('button', { name: /tequila/i }));
    await user.click(screen.getByRole('button', { name: '20 %' }));

    // 2 × 30 + 100 + 40 = 200; 20 % of 200 = 40; 200 + 40 = 240
    expect(orderLines()).toHaveLength(3);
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
    await renderMenu();

    await user.click(screen.getByRole('button', { name: /tequila/i }));
    await user.type(screen.getByLabelText('Otro porcentaje'), '15');

    // 15 % of 40 = 6; 40 + 6 = 46
    expect(screen.getByText('6,00 €')).toBeInTheDocument();
    expect(screen.getByText('46,00 €')).toBeInTheDocument();
  });

  it('changes quantities, removes a line and clears the order', async () => {
    const user = userEvent.setup();
    await renderMenu();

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
    expect(orderLines()).toHaveLength(1);

    await user.click(screen.getByRole('button', { name: 'Vaciar Orden' }));
    expect(screen.getByText('Tu orden está vacía')).toBeInTheDocument();
  });

  it('pays the order and shows the paid total', async () => {
    const user = userEvent.setup();
    await renderMenu();

    await user.click(screen.getByRole('button', { name: /rib eye 800g/i }));
    await user.click(screen.getByRole('button', { name: '10 %' }));
    await user.click(screen.getByRole('button', { name: 'Pagar' }));

    expect(
      screen.getByText('Pedido realizado. Total pagado: 110,00 €')
    ).toBeInTheDocument();
    expect(screen.getByText('Tu orden está vacía')).toBeInTheDocument();
  });

  it('restores the order from localStorage on load', async () => {
    localStorage.setItem(
      ORDER_STORAGE_KEY,
      JSON.stringify([{ ...menuItems[8], quantity: 2 }])
    );

    await renderMenu();

    expect(screen.getByText('Tequila - 40,00 €')).toBeInTheDocument();
    expect(screen.getByText('2 items')).toBeInTheDocument();
  });

  it('shows the detail of a product and adds it to the order from there', async () => {
    const user = userEvent.setup();
    await renderMenu();

    await user.click(
      screen.getByRole('link', { name: 'Ver detalle de Tequila' })
    );

    expect(
      await screen.findByRole('heading', { name: 'Tequila' })
    ).toBeInTheDocument();
    expect(screen.getByText('40,00 €')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Añadir a la orden' }));
    await user.click(screen.getByRole('button', { name: 'Añadir a la orden' }));
    expect(screen.getByText('Tienes 2 en la orden.')).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Volver al menú' }));

    expect(await screen.findByText('Tequila - 40,00 €')).toBeInTheDocument();
    expect(screen.getByText('2 items')).toBeInTheDocument();
  });

  it('shows the not found page for an unknown route', async () => {
    renderApp('/no-existe');

    expect(
      await screen.findByRole('heading', { name: 'Página no encontrada' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Calculadora de Propinas y Consumo',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Volver al menú' })
    ).toHaveAttribute('href', '/');
  });

  it('shows the not found page for a product that does not exist', async () => {
    renderApp('/productos/99');

    expect(
      await screen.findByRole('heading', { name: 'Página no encontrada' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('No existe ningún producto con el id 99.')
    ).toBeInTheDocument();
  });
});
