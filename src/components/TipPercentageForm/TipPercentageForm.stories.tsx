import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { TipPercentageForm } from './TipPercentageForm';

const meta = {
  component: TipPercentageForm,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    tip: 0,
    onTipChange: fn(),
  },
} satisfies Meta<typeof TipPercentageForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = {
  args: {
    tip: 0.2,
  },
};

export const CustomTip: Story = {
  args: {
    tip: 0.15,
  },
};

export const InvalidCustomTip: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Otro porcentaje'), '0');
  },
};
