import { useEffect, useState } from 'react';
import type { MenuItem, OrderItem } from '../types';

/** Minimum quantity of a product in the order. */
export const MIN_ITEMS = 1;

/** Maximum quantity of the same product in the order. */
export const MAX_ITEMS = 10;

/** Tip percentages the customer can choose, as a fraction of the subtotal. */
export const TIP_OPTIONS = [
  { value: 0.1, label: '10 %' },
  { value: 0.2, label: '20 %' },
  { value: 0.5, label: '50 %' },
];

/** Key used to persist the order in `localStorage`. */
export const ORDER_STORAGE_KEY = 'calculator-order';

/** Key used to persist the tip in `localStorage`. */
export const TIP_STORAGE_KEY = 'calculator-tip';

/**
 * Reads the order saved in `localStorage`.
 *
 * @returns The saved lines, or an empty array when there is nothing saved
 * or the saved data is corrupt.
 */
const loadOrder = (): OrderItem[] => {
  try {
    const stored = localStorage.getItem(ORDER_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

/**
 * Reads the tip saved in `localStorage`.
 *
 * @returns The saved tip, or 0 when there is nothing saved or the saved data
 * is corrupt.
 */
const loadTip = (): number => {
  try {
    const stored = localStorage.getItem(TIP_STORAGE_KEY);
    return stored ? JSON.parse(stored) : 0;
  } catch {
    return 0;
  }
};

/**
 * Manages the order of the Calculator: its lines, the tip and the payment.
 *
 * The order and the tip are restored from `localStorage` on the first render
 * and saved again every time they change, so they survive a page reload.
 *
 * @example
 * ```tsx
 * const { order, addItem, clearOrder } = useOrder();
 *
 * <MenuItem item={item} onAdd={addItem} />
 * ```
 *
 * @returns The order, the tip, the last paid total and the functions to
 * modify them.
 */
export const useOrder = () => {
  const [order, setOrder] = useState<OrderItem[]>(loadOrder);
  const [tip, setTip] = useState(loadTip);
  const [paidTotal, setPaidTotal] = useState<number | null>(null);

  useEffect(() => {
    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
  }, [order]);

  useEffect(() => {
    localStorage.setItem(TIP_STORAGE_KEY, JSON.stringify(tip));
  }, [tip]);

  /**
   * Adds a product to the order. If it is already there, its quantity is
   * incremented up to {@link MAX_ITEMS}.
   *
   * @param item - The product to add.
   */
  const addItem = (item: MenuItem) => {
    setPaidTotal(null);
    const exists = order.find((orderItem) => orderItem.id === item.id);
    if (exists) {
      if (exists.quantity >= MAX_ITEMS) return;
      setOrder(
        order.map((orderItem) =>
          orderItem.id === item.id
            ? { ...orderItem, quantity: orderItem.quantity + 1 }
            : orderItem
        )
      );
    } else {
      setOrder([...order, { ...item, quantity: 1 }]);
    }
  };

  /**
   * Increments the quantity of a line, up to {@link MAX_ITEMS}.
   *
   * @param id - The id of the product.
   */
  const increaseQuantity = (id: OrderItem['id']) => {
    setOrder(
      order.map((item) =>
        item.id === id && item.quantity < MAX_ITEMS
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  /**
   * Decrements the quantity of a line, down to {@link MIN_ITEMS}.
   *
   * @param id - The id of the product.
   */
  const decreaseQuantity = (id: OrderItem['id']) => {
    setOrder(
      order.map((item) =>
        item.id === id && item.quantity > MIN_ITEMS
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  /**
   * Removes a line from the order, whatever its quantity.
   *
   * @param id - The id of the product.
   */
  const removeItem = (id: OrderItem['id']) => {
    setOrder(order.filter((item) => item.id !== id));
  };

  /** Removes every line and the tip. */
  const clearOrder = () => {
    setOrder([]);
    setTip(0);
  };

  /**
   * Pays the order: saves the paid total to show the message and empties the
   * order and the tip.
   *
   * @param total - The total paid, tip included.
   */
  const payOrder = (total: number) => {
    setPaidTotal(total);
    clearOrder();
  };

  return {
    order,
    tip,
    paidTotal,
    addItem,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    setTip,
    clearOrder,
    payOrder,
  };
};
