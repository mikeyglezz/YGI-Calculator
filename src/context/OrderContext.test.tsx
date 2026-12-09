import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { menuItems } from '../data/db';
import { useOrderContext } from './OrderContext';
import { OrderProvider } from './OrderProvider';

describe('useOrderContext', () => {
  it('shares the order of the nearest OrderProvider', () => {
    const { result } = renderHook(() => useOrderContext(), {
      wrapper: OrderProvider,
    });

    act(() => result.current.addItem(menuItems[0]));

    expect(result.current.order).toEqual([{ ...menuItems[0], quantity: 1 }]);
  });

  it('throws when it is used outside an OrderProvider', () => {
    expect(() => renderHook(() => useOrderContext())).toThrow(
      'useOrderContext must be used inside an OrderProvider'
    );
  });
});
