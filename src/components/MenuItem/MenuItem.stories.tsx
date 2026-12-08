import type { Meta, StoryObj } from '@storybook/react-vite';
import { menuItems } from '../../data/db';
import { MenuItem } from './MenuItem';

const meta = {
  component: MenuItem,
  args: {
    item: menuItems[0],
  },
  decorators: [
    (Story) => (
      <div className="max-w-xs">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MenuItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
