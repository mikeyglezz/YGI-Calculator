import type { Meta, StoryObj } from '@storybook/react-vite';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { routes } from './router';

/** The whole app with its real routes, starting at `route`. */
const App = ({ route }: { route: string }) => (
  <RouterProvider
    router={createMemoryRouter(routes, { initialEntries: [route] })}
  />
);

const meta = {
  title: 'App',
  component: App,
  parameters: {
    layout: 'fullscreen',
    router: false,
  },
  args: {
    route: '/',
  },
} satisfies Meta<typeof App>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Menu: Story = {};

export const ProductDetail: Story = {
  args: { route: '/productos/9' },
};

export const NewProduct: Story = {
  args: { route: '/productos/nuevo' },
};

export const NotFound: Story = {
  args: { route: '/no-existe' },
};

export const ProductNotFound: Story = {
  args: { route: '/productos/99' },
};
