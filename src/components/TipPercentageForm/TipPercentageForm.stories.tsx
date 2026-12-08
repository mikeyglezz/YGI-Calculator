import type { Meta, StoryObj } from '@storybook/react-vite';
import { TipPercentageForm } from './TipPercentageForm';

const meta = {
  component: TipPercentageForm,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof TipPercentageForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
