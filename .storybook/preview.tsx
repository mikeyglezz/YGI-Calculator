import type { Preview } from '@storybook/react-vite';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { sb } from 'storybook/test';
import '../src/index.css';

// Storybook uses the fake menu of `src/api/products/__mocks__`, not Supabase.
sb.mock(import('../src/api/products/products.ts'));

const preview: Preview = {
  tags: ['autodocs'],
  decorators: [
    // Components with a <Link> need a router. Stories that bring their own,
    // like the pages of the app, turn it off with `router: false`.
    (Story, { parameters }) => {
      if (parameters.router === false) return <Story />;

      const router = createMemoryRouter([{ path: '*', element: <Story /> }]);
      return <RouterProvider router={router} />;
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
