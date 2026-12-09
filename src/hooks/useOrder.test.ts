import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { MenuItem } from '../types';
import {
  MAX_ITEMS,
  MIN_ITEMS,
  ORDER_STORAGE_KEY,
  TIP_STORAGE_KEY,
  useOrder,
} from './useOrder';

const pizza: MenuItem = {
  id: 1,
  name: 'Pizza de prueba',
  price: 25,
  image: 'img/pizza_chica.jpg',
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

  it('does not add more than the maximum quantity of a product', () => {
    const { result } = renderHook(() => useOrder());

    for (let i = 0; i < MAX_ITEMS + 2; i++) {
      act(() => result.current.addItem(pizza));
    }

    expect(result.current.order[0].quantity).toBe(MAX_ITEMS);
  });

  it('increases and decreases the quantity within the limits', () => {
    const { result } = renderHook(() => useOrder());
    act(() => result.current.addItem(pizza));

    act(() => result.current.increaseQuantity(pizza.id));
    expect(result.current.order[0].quantity).toBe(2);

    act(() => result.current.decreaseQuantity(pizza.id));
    act(() => result.current.decreaseQuantity(pizza.id));
    expect(result.current.order[0].quantity).toBe(MIN_ITEMS);
  });

  it('removes a product from the order', () => {
    const { result } = renderHook(() => useOrder());
    act(() => result.current.addItem(pizza));

    act(() => result.current.removeItem(pizza.id));

    expect(result.current.order).toEqual([]);
  });

  it('chooses the tip', () => {
    const { result } = renderHook(() => useOrder());

    act(() => result.current.setTip(0.2));

    expect(result.current.tip).toBe(0.2);
  });

  it('clears the order and the tip', () => {
    const { result } = renderHook(() => useOrder());
    act(() => result.current.addItem(pizza));
    act(() => result.current.setTip(0.2));

    act(() => result.current.clearOrder());

    expect(result.current.order).toEqual([]);
    expect(result.current.tip).toBe(0);
  });

  it('pays the order: saves the paid total and empties the order', () => {
    const { result } = renderHook(() => useOrder());
    act(() => result.current.addItem(pizza));
    act(() => result.current.setTip(0.2));

    act(() => result.current.payOrder(30));

    expect(result.current.paidTotal).toBe(30);
    expect(result.current.order).toEqual([]);
    expect(result.current.tip).toBe(0);
  });

  it('restores the order and the tip from localStorage', () => {
    localStorage.setItem(
      ORDER_STORAGE_KEY,
      JSON.stringify([{ ...pizza, quantity: 3 }])
    );
    localStorage.setItem(TIP_STORAGE_KEY, JSON.stringify(0.5));

    const { result } = renderHook(() => useOrder());

    expect(result.current.order).toEqual([{ ...pizza, quantity: 3 }]);
    expect(result.current.tip).toBe(0.5);
  });

  it('starts empty when the saved data is corrupt', () => {
    localStorage.setItem(ORDER_STORAGE_KEY, '{not valid json');
    localStorage.setItem(TIP_STORAGE_KEY, 'abc');

    const { result } = renderHook(() => useOrder());

    expect(result.current.order).toEqual([]);
    expect(result.current.tip).toBe(0);
  });

  it('saves the order and the tip in localStorage when they change', () => {
    const { result } = renderHook(() => useOrder());

    act(() => result.current.addItem(pizza));
    act(() => result.current.setTip(0.1));

    expect(JSON.parse(localStorage.getItem(ORDER_STORAGE_KEY)!)).toEqual([
      { ...pizza, quantity: 1 },
    ]);
    expect(JSON.parse(localStorage.getItem(TIP_STORAGE_KEY)!)).toBe(0.1);
  });
});
