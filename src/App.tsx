import { useState } from 'react';
import {
  Footer,
  Header,
  MenuItem,
  OrderContents,
  OrderTotals,
  TipPercentageForm,
} from './components';
import { menuItems } from './data/db';
import type { MenuItem as MenuItemType, OrderItem } from './types';

const App = () => {
  const [menu] = useState(menuItems);
  const [order, setOrder] = useState<OrderItem[]>([]);
  const [tip, setTip] = useState(0);

  const addItem = (item: MenuItemType) => {
    const exists = order.find((orderItem) => orderItem.id === item.id);
    if (exists) {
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

  return (
    <>
      <Header />

      <main className="mx-auto mt-10 grid max-w-6xl gap-10 px-4 lg:grid-cols-2">
        <section aria-labelledby="menu-title">
          <h2 id="menu-title" className="text-4xl font-black">
            Menú
          </h2>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {menu.map((item) => (
              <MenuItem key={item.id} item={item} onAdd={addItem} />
            ))}
          </div>
        </section>

        <section
          aria-labelledby="order-title"
          className="rounded-lg border border-dashed border-gray-400 p-5"
        >
          <OrderContents order={order} />
          <TipPercentageForm tip={tip} onTipChange={setTip} />
          <OrderTotals order={order} tip={tip} />
        </section>
      </main>

      <Footer />
    </>
  );
};

export default App;
