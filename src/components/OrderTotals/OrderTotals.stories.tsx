import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { menuItems } from '../../data/db';
import { OrderTotals } from './OrderTotals';

const meta = {
  component: OrderTotals,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    order: [],
    tip: 0,
    onClear: fn(),
  },
} satisfies Meta<typeof OrderTotals>;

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
    tip: 0.2,
  },
};
