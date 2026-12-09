import { describe, expect, it } from 'vitest';
import { validateCustomTip } from './validateCustomTip';

const message = 'Escribe un número entero entre 1 y 100.';

describe('validateCustomTip', () => {
  it.each(['1', '15', '100'])('accepts %s', (value) => {
    expect(validateCustomTip(value)).toBeNull();
  });

  // One row per rule the value breaks.
  it.each([
    { value: '', reason: 'empty' },
    { value: '0', reason: 'below the minimum' },
    { value: '-5', reason: 'negative' },
    { value: '101', reason: 'above the maximum' },
    { value: '12.5', reason: 'not a whole number' },
    { value: 'diez', reason: 'not a number' },
  ])('rejects "$value" ($reason)', ({ value }) => {
    expect(validateCustomTip(value)).toBe(message);
  });
});
