import type { Meta, StoryObj } from '@storybook/react-vite';
import { OrderTotals } from './OrderTotals';

const meta = {
  component: OrderTotals,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof OrderTotals>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
