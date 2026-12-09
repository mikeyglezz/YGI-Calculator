import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('New product', () => {
  test('shows accessible errors when the form is empty', async ({ page }) => {
    await page.goto('/productos/nuevo');
    await page.getByRole('button', { name: 'Guardar producto' }).click();

    const name = page.getByLabel('Nombre');
    await expect(name).toBeFocused();
    await expect(name).toHaveAttribute('aria-invalid', 'true');
    await expect(name).toHaveAccessibleDescription(
      'Escribe el nombre del producto.'
    );
    await expect(page.getByLabel('Precio (euros)')).toHaveAccessibleDescription(
      'Escribe un precio mayor que cero.'
    );

    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });

  test('creates a product with its image and shows it in the menu', async ({
    page,
  }) => {
    const name = `Playwright ${Date.now()}`;

    await page.goto('/productos/nuevo');
    await page.getByLabel('Nombre').fill(name);
    await page.getByLabel('Precio (euros)').fill('9.5');
    await page.getByLabel('Imagen').setInputFiles('public/img/limonada.jpg');
    await expect(
      page.getByRole('img', { name: 'Vista previa de la imagen elegida' })
    ).toBeVisible();

    await page.getByRole('button', { name: 'Guardar producto' }).click();

    await expect(page).toHaveURL(/\/productos\/\d+$/);
    await expect(page.getByRole('heading', { name })).toBeVisible();
    await expect(page.getByText('9,50 €')).toBeVisible();
    await expect(page.getByRole('img', { name })).toHaveAttribute(
      'src',
      /\/storage\/v1\/object\/public\/products\/\d+-limonada\.jpg$/
    );

    await page.getByRole('link', { name: 'Volver al menú' }).click();
    await expect(
      page.getByRole('link', { name: `Ver detalle de ${name}` })
    ).toBeVisible();
  });
});
