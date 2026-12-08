import type { Meta, StoryObj } from '@storybook/react-vite';
import { OrderContents } from './OrderContents';

const meta = {
  component: OrderContents,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof OrderContents>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
