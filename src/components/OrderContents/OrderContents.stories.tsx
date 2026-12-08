import type { Meta, StoryObj } from '@storybook/react-vite';
import { menuItems } from '../../data/db';
import { OrderContents } from './OrderContents';

const meta = {
  component: OrderContents,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    order: [],
  },
} satisfies Meta<typeof OrderContents>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const WithItems: Story = {
  args: {
    order: [
      { ...menuItems[0], quantity: 2 },
      { ...menuItems[6], quantity: 1 },
      { ...menuItems[8], quantity: 1 },
    ],
  },
};
