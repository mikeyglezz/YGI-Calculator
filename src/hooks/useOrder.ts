import { useState } from 'react';
import type { MenuItem, OrderItem } from '../types';

export const MIN_ITEMS = 1;
export const MAX_ITEMS = 10;

export const useOrder = () => {
  const [order, setOrder] = useState<OrderItem[]>([]);
  const [tip, setTip] = useState(0);
  const [paidTotal, setPaidTotal] = useState<number | null>(null);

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

  const increaseQuantity = (id: OrderItem['id']) => {
    setOrder(
      order.map((item) =>
        item.id === id && item.quantity < MAX_ITEMS
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id: OrderItem['id']) => {
    setOrder(
      order.map((item) =>
        item.id === id && item.quantity > MIN_ITEMS
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeItem = (id: OrderItem['id']) => {
    setOrder(order.filter((item) => item.id !== id));
  };

  const clearOrder = () => {
    setOrder([]);
    setTip(0);
  };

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
