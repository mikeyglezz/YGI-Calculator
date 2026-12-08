import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TipPercentageForm } from './TipPercentageForm';

describe('TipPercentageForm', () => {
  it('starts with no tip selected', () => {
    render(<TipPercentageForm tip={0} onTipChange={vi.fn()} />);
    expect(
      screen.getByRole('heading', { name: 'Propina:' })
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '10 %' })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
    expect(screen.getByRole('button', { name: '20 %' })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
    expect(screen.getByRole('button', { name: '50 %' })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  });

  it('marks the selected tip', () => {
    render(<TipPercentageForm tip={0.2} onTipChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: '20 %' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(screen.getByRole('button', { name: '10 %' })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  });

  it('calls onTipChange with the percentage when a button is clicked', async () => {
    const user = userEvent.setup();
    const onTipChange = vi.fn();
    render(<TipPercentageForm tip={0} onTipChange={onTipChange} />);

    await user.click(screen.getByRole('button', { name: '50 %' }));

    expect(onTipChange).toHaveBeenCalledTimes(1);
    expect(onTipChange).toHaveBeenCalledWith(0.5);
  });
});
