import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('shows the menu and the order sections', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Menú' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Orden' })).toBeInTheDocument();
  });

  it('shows the 12 products of the menu', () => {
    render(<App />);
    expect(screen.getAllByRole('button', { name: /30,00 €/ })).toHaveLength(12);
  });
});
