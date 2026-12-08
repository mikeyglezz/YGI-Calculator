import { describe, expect, it } from 'vitest';
import { formatCurrency } from './formatCurrency';

// Intl puts a non-breaking space between the number and the euro sign
describe('formatCurrency', () => {
  it('formats an amount in euros with two decimals', () => {
    expect(formatCurrency(60)).toBe('60,00 €');
  });

  it('formats zero', () => {
    expect(formatCurrency(0)).toBe('0,00 €');
  });
});
