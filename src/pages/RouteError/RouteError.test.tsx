import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { Layout } from '../../layouts';
import { RouteError } from './RouteError';

describe('RouteError', () => {
  it('shows the error of a loader inside the layout, with a way back', async () => {
    const router = createMemoryRouter([
      {
        Component: Layout,
        children: [
          {
            ErrorBoundary: RouteError,
            children: [
              {
                index: true,
                loader: () => {
                  throw new Error('No se ha podido cargar el menú');
                },
              },
            ],
          },
        ],
      },
    ]);

    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole('heading', { name: 'Algo ha fallado' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('No se ha podido cargar el menú')
    ).toBeInTheDocument();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Volver al menú' })
    ).toHaveAttribute('href', '/');
  });
});
