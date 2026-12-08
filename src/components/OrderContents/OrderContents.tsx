import { MAX_ITEMS, MIN_ITEMS } from '../../hooks';
import type { OrderItem } from '../../types';
import { formatCurrency } from '../../utils';

type OrderContentsProps = {
  order: OrderItem[];
  onIncrease: (id: OrderItem['id']) => void;
  onDecrease: (id: OrderItem['id']) => void;
  onRemove: (id: OrderItem['id']) => void;
};

export const OrderContents = ({
  order,
  onIncrease,
  onDecrease,
  onRemove,
}: OrderContentsProps) => {
  const isEmpty = order.length === 0;
  const itemCount = order.reduce((total, item) => total + item.quantity, 0);

  return (
    <div>
      <div className="flex items-center gap-3">
        <h2 id="order-title" className="text-4xl font-black">
          Orden
        </h2>
        <span
          className="bg-brand-100 text-brand-800 rounded-full px-3 py-0.5 text-sm font-bold"
          aria-live="polite"
        >
          {itemCount} items
        </span>
      </div>

      {isEmpty ? (
        <div className="mt-6 rounded-xl border-2 border-dashed border-stone-200 py-10 text-center">
          <p className="font-bold text-stone-700">Tu orden está vacía</p>
          <p className="mt-1 text-sm text-stone-500">
            Añade productos desde el menú
          </p>
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-stone-200 border-y border-stone-200">
          {order.map((item) => (
            <li
              key={item.id}
              className="motion-safe:animate-fade-in flex items-center gap-3 py-3"
            >
              <img
                className="size-14 rounded-lg object-cover"
                src={`/img/${item.image}.jpg`}
                alt=""
              />
              <div className="flex-1">
                <p className="text-stone-700">
                  {item.name} - {formatCurrency(item.price)}
                </p>
                <div className="mt-2 flex items-center gap-3 font-bold">
                  <button
                    type="button"
                    className="hover:bg-brand-100 focus-visible:outline-brand-700 size-7 cursor-pointer rounded-full bg-stone-100 text-stone-800 transition focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-stone-100"
                    aria-label={`Quitar una unidad de ${item.name}`}
                    disabled={item.quantity <= MIN_ITEMS}
                    onClick={() => onDecrease(item.id)}
                  >
                    -
                  </button>
                  {item.quantity}
                  <button
                    type="button"
                    className="hover:bg-brand-100 focus-visible:outline-brand-700 size-7 cursor-pointer rounded-full bg-stone-100 text-stone-800 transition focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-stone-100"
                    aria-label={`Añadir una unidad de ${item.name}`}
                    disabled={item.quantity >= MAX_ITEMS}
                    onClick={() => onIncrease(item.id)}
                  >
                    +
                  </button>
                </div>
              </div>
              <p className="font-black text-stone-900">
                {formatCurrency(item.price * item.quantity)}
              </p>
              <button
                type="button"
                className="focus-visible:outline-brand-700 size-7 cursor-pointer rounded-full text-sm font-bold text-stone-500 transition hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-offset-2"
                aria-label={`Eliminar ${item.name} de la orden`}
                onClick={() => onRemove(item.id)}
              >
                X
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
