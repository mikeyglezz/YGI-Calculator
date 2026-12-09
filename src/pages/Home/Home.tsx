import { useLoaderData } from 'react-router';
import {
  MenuItem,
  OrderContents,
  OrderTotals,
  TipPercentageForm,
} from '../../components';
import { useOrderContext } from '../../context';
import type { productsLoader } from '../../loaders';

export const Home = () => {
  const menu = useLoaderData<typeof productsLoader>();
  const {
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
  } = useOrderContext();

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <section aria-labelledby="menu-title">
        <h2 id="menu-title" className="text-4xl font-black text-stone-900">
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
        className="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200 lg:sticky lg:top-6"
      >
        <OrderContents
          order={order}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
          onRemove={removeItem}
        />
        <TipPercentageForm tip={tip} onTipChange={setTip} />
        <OrderTotals
          order={order}
          tip={tip}
          paidTotal={paidTotal}
          onClear={clearOrder}
          onPay={payOrder}
        />
      </section>
    </div>
  );
};
