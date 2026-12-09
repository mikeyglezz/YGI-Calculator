import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { TipPercentageForm } from './TipPercentageForm';

/**
 * Renders the form with its own tip state, as App does, so that typing in
 * the custom field updates the tip it receives.
 */
const renderTipForm = (initialTip = 0) => {
  const onTipChange = vi.fn();

  const Wrapper = () => {
    const [tip, setTip] = useState(initialTip);
    return (
      <TipPercentageForm
        tip={tip}
        onTipChange={(value) => {
          onTipChange(value);
          setTip(value);
        }}
      />
    );
  };

  render(<Wrapper />);
  return { onTipChange };
};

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
    expect(screen.getByLabelText('Otro porcentaje')).toHaveValue(null);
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

  it('applies a custom tip written in the field', async () => {
    const user = userEvent.setup();
    const { onTipChange } = renderTipForm();

    await user.type(screen.getByLabelText('Otro porcentaje'), '15');

    expect(onTipChange).toHaveBeenLastCalledWith(0.15);
    expect(screen.getByLabelText('Otro porcentaje')).toHaveValue(15);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    for (const name of ['10 %', '20 %', '50 %']) {
      expect(screen.getByRole('button', { name })).toHaveAttribute(
        'aria-pressed',
        'false'
      );
    }
  });

  it('shows an accessible error and applies no tip for an invalid value', async () => {
    const user = userEvent.setup();
    const { onTipChange } = renderTipForm();
    const field = screen.getByLabelText('Otro porcentaje');

    await user.type(field, '150');

    const message = 'Escribe un número entero entre 1 y 100.';
    expect(screen.getByRole('alert')).toHaveTextContent(message);
    expect(field).toHaveAttribute('aria-invalid', 'true');
    expect(field).toHaveAccessibleDescription(message);
    expect(onTipChange).toHaveBeenLastCalledWith(0);
  });

  it('removes the error when the value is fixed', async () => {
    const user = userEvent.setup();
    const { onTipChange } = renderTipForm();
    const field = screen.getByLabelText('Otro porcentaje');

    await user.type(field, '150');
    await user.type(field, '{Backspace}');

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(field).toHaveAttribute('aria-invalid', 'false');
    expect(onTipChange).toHaveBeenLastCalledWith(0.15);
  });

  it('empties the field when a button is chosen after a custom tip', async () => {
    const user = userEvent.setup();
    renderTipForm(0.15);
    const field = screen.getByLabelText('Otro porcentaje');
    expect(field).toHaveValue(15);

    await user.click(screen.getByRole('button', { name: '20 %' }));

    expect(field).toHaveValue(null);
    expect(screen.getByRole('button', { name: '20 %' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });
});
