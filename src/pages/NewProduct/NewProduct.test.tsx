import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderApp } from '../../test';

const image = new File(['x'], 'nachos.jpg', { type: 'image/jpeg' });

// Submitting the form (validation messages, focus and the redirect to the new
// product) cannot run under jsdom, whose FormData the Node Request does not
// read; the end-to-end tests cover it, and validateNewProduct has its own.
describe('NewProduct', () => {
  it('is reached from the header menu, which marks it as the current page', async () => {
    const user = userEvent.setup();
    renderApp('/');

    await user.click(
      await screen.findByRole('link', { name: 'Nuevo producto' })
    );

    expect(
      await screen.findByRole('heading', { name: 'Nuevo producto' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Nuevo producto' })
    ).toHaveAttribute('aria-current', 'page');
  });

  it('previews the chosen image', async () => {
    const user = userEvent.setup();
    renderApp('/productos/nuevo');

    await user.upload(await screen.findByLabelText('Imagen'), image);

    expect(
      screen.getByRole('img', { name: 'Vista previa de la imagen elegida' })
    ).toBeInTheDocument();
  });
});
