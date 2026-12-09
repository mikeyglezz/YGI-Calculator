import { createContext, useContext } from 'react';
import type { useOrder } from '../hooks';

/** Everything `useOrder` returns, shared with the whole app through context. */
export type OrderContextValue = ReturnType<typeof useOrder>;

export const OrderContext = createContext<OrderContextValue | null>(null);

/**
 * Reads the order from the nearest {@link OrderProvider}.
 *
 * @throws If there is no `OrderProvider` above the component.
 */
export const useOrderContext = () => {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error('useOrderContext must be used inside an OrderProvider');
  }

  return context;
};
