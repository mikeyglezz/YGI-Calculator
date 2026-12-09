import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

/** The order panel, where the lines, the tip and the summary are. */
const orderPanel = (page: Page) => page.getByRole('region', { name: 'Orden' });

test.describe('Order', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Menú' })).toBeVisible();
  });

  test('adds products, changes quantities, chooses a tip, survives a reload and pays', async ({
    page,
  }) => {
    const order = orderPanel(page);

    await page.getByRole('button', { name: /Pizza a la Leña Chica/ }).click();
    await page.getByRole('button', { name: /Tequila/ }).click();
    await expect(order.getByText('2 items')).toBeVisible();

    await order
      .getByRole('button', {
        name: 'Añadir una unidad de Pizza a la Leña Chica',
      })
      .click();
    await expect(order.getByText('3 items')).toBeVisible();

    // 2 × 30 + 40 = 100; 20 % of 100 = 20; 100 + 20 = 120
    await order.getByRole('button', { name: '20 %' }).click();
    await expect(order.getByRole('button', { name: '20 %' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    await expect(order.getByText('120,00 €')).toBeVisible();

    await page.reload();
    await expect(order.getByText('3 items')).toBeVisible();
    await expect(order.getByRole('button', { name: '20 %' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    await expect(order.getByText('120,00 €')).toBeVisible();

    await order
      .getByRole('button', {
        name: 'Quitar una unidad de Pizza a la Leña Chica',
      })
      .click();
    // 30 + 40 = 70; 20 % of 70 = 14; 70 + 14 = 84
    await expect(order.getByText('84,00 €')).toBeVisible();

    await order.getByRole('button', { name: 'Pagar' }).click();
    await expect(
      order.getByText('Pedido realizado. Total pagado: 84,00 €')
    ).toBeVisible();
    await expect(order.getByText('Tu orden está vacía')).toBeVisible();
  });

  test('applies a custom tip and explains an invalid one', async ({ page }) => {
    const order = orderPanel(page);
    await page.getByRole('button', { name: /Tequila/ }).click();

    const field = order.getByLabel('Otro porcentaje');
    await field.fill('15');
    // 15 % of 40 = 6; 40 + 6 = 46
    await expect(order.getByText('46,00 €')).toBeVisible();

    await field.fill('150');
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await expect(field).toHaveAccessibleDescription(
      'Escribe un número entero entre 1 y 100.'
    );
    await expect(order.getByText('40,00 €').last()).toBeVisible();
  });

  test('removes a line and clears the order', async ({ page }) => {
    const order = orderPanel(page);
    await page.getByRole('button', { name: /Tequila/ }).click();
    await page.getByRole('button', { name: /Limonada/ }).click();

    await order
      .getByRole('button', { name: 'Eliminar Tequila de la orden' })
      .click();
    await expect(order.getByRole('listitem')).toHaveCount(1);

    await order.getByRole('button', { name: 'Vaciar Orden' }).click();
    await expect(order.getByText('Tu orden está vacía')).toBeVisible();
    await expect(order.getByRole('button', { name: 'Pagar' })).toBeDisabled();
  });

  test('has no accessibility violations with the order full', async ({
    page,
  }) => {
    await page.getByRole('button', { name: /Pizza a la Leña Chica/ }).click();
    await page.getByRole('button', { name: /Rib Eye 800g/ }).click();
    await page.getByRole('button', { name: /Tequila/ }).click();
    await orderPanel(page).getByRole('button', { name: '20 %' }).click();

    const results = await new AxeBuilder({ page }).analyze();

    expect(results.violations).toEqual([]);
  });
});
