import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from '../router';

/** Renders a component inside a router in memory, for those that use <Link>. */
export const renderWithRouter = (ui: ReactElement) => {
  const router = createMemoryRouter([{ path: '*', element: ui }]);

  return render(<RouterProvider router={router} />);
};

/** Renders the whole app, with its real routes, starting at `route`. */
export const renderApp = (route = '/') => {
  const router = createMemoryRouter(routes, { initialEntries: [route] });

  return render(<RouterProvider router={router} />);
};
