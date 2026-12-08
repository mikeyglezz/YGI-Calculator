import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { MenuItem } from '../types';
import { useOrder } from './useOrder';

const pizza: MenuItem = {
  id: 1,
  name: 'Pizza de prueba',
  price: 25,
  image: 'pizza_chica',
};

describe('useOrder', () => {
  it('starts with an empty order and no tip', () => {
    const { result } = renderHook(() => useOrder());
    expect(result.current.order).toEqual([]);
    expect(result.current.tip).toBe(0);
  });

  it('adds a product with quantity 1', () => {
    const { result } = renderHook(() => useOrder());

    act(() => result.current.addItem(pizza));

    expect(result.current.order).toEqual([{ ...pizza, quantity: 1 }]);
  });

  it('increments the quantity when the same product is added again', () => {
    const { result } = renderHook(() => useOrder());

    act(() => result.current.addItem(pizza));
    act(() => result.current.addItem(pizza));

    expect(result.current.order).toHaveLength(1);
    expect(result.current.order[0].quantity).toBe(2);
  });

  it('chooses the tip', () => {
    const { result } = renderHook(() => useOrder());

    act(() => result.current.setTip(0.2));

    expect(result.current.tip).toBe(0.2);
  });
});
