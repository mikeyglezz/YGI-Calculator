import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('Navigation', () => {
  test('opens the detail of a product from its card and adds it to the order', async ({
    page,
  }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Ver detalle de Tequila' }).click();

    await expect(page).toHaveURL(/\/productos\/\d+$/);
    await expect(page.getByRole('heading', { name: 'Tequila' })).toBeVisible();

    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);

    await page.getByRole('button', { name: 'Añadir a la orden' }).click();
    await expect(page.getByText('Tienes 1 en la orden.')).toBeVisible();

    await page.getByRole('link', { name: 'Volver al menú' }).click();
    await expect(page).toHaveURL('/');
    await expect(page.getByText('Tequila - 40,00 €')).toBeVisible();
  });

  test('goes to the new product page from the header and back', async ({
    page,
  }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Principal' });

    await nav.getByRole('link', { name: 'Nuevo producto' }).click();
    await expect(page).toHaveURL('/productos/nuevo');
    await expect(
      nav.getByRole('link', { name: 'Nuevo producto' })
    ).toHaveAttribute('aria-current', 'page');

    await nav.getByRole('link', { name: 'Menú' }).click();
    await expect(page.getByRole('heading', { name: 'Menú' })).toBeVisible();
  });

  test('shows the not found page for an unknown URL', async ({ page }) => {
    await page.goto('/esta-pagina-no-existe');

    await expect(
      page.getByRole('heading', { name: 'Página no encontrada' })
    ).toBeVisible();

    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);

    await page.getByRole('link', { name: 'Volver al menú' }).click();
    await expect(page).toHaveURL('/');
  });

  test('shows the not found page for a product that does not exist', async ({
    page,
  }) => {
    await page.goto('/productos/999999');

    await expect(
      page.getByRole('heading', { name: 'Página no encontrada' })
    ).toBeVisible();
    await expect(
      page.getByText('No existe ningún producto con el id 999999.')
    ).toBeVisible();
  });
});
