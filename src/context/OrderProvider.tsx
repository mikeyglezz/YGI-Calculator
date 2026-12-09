import type { ReactNode } from 'react';
import { useOrder } from '../hooks';
import { OrderContext } from './OrderContext';

/** Props of {@link OrderProvider}. */
export type OrderProviderProps = {
  children: ReactNode;
};

/** Creates the single order of the app and makes it available to its children. */
export const OrderProvider = ({ children }: OrderProviderProps) => {
  const order = useOrder();

  return <OrderContext value={order}>{children}</OrderContext>;
};
