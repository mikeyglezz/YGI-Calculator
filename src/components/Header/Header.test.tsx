import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Header } from './Header';

describe('Header', () => {
  it('shows the application title as the main heading', () => {
    render(<Header />);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Calculadora de Propinas y Consumo',
      })
    ).toBeInTheDocument();
  });
});
