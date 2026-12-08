import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TipPercentageForm } from './TipPercentageForm';

describe('TipPercentageForm', () => {
  it('shows the tip title', () => {
    render(<TipPercentageForm />);
    expect(
      screen.getByRole('heading', { name: 'Propina:' })
    ).toBeInTheDocument();
  });

  it('shows a button for each tip percentage', () => {
    render(<TipPercentageForm />);
    expect(screen.getByRole('button', { name: '10 %' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '20 %' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '50 %' })).toBeInTheDocument();
  });
});
