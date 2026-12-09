import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '../../test';
import { Header } from './Header';

describe('Header', () => {
  it('shows the application title as the main heading', () => {
    renderWithRouter(<Header />);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Calculadora de Propinas y Consumo',
      })
    ).toBeInTheDocument();
  });

  it('links to the menu and to the new product page', () => {
    renderWithRouter(<Header />);
    const nav = screen.getByRole('navigation', { name: 'Principal' });
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Menú' })).toHaveAttribute(
      'href',
      '/'
    );
    expect(
      screen.getByRole('link', { name: 'Nuevo producto' })
    ).toHaveAttribute('href', '/productos/nuevo');
  });
});
