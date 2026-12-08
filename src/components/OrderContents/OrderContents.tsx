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
          className="rounded-full border border-gray-500 px-3 text-sm font-bold"
          aria-live="polite"
        >
          {itemCount} items
        </span>
      </div>

      {isEmpty ? (
        <div className="mt-10 text-center">
          <p>Tu orden está vacía</p>
          <p className="mt-1 text-sm text-gray-500">
            Añade productos desde el menú
          </p>
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-gray-300 border-y border-gray-300">
          {order.map((item) => (
            <li
              key={item.id}
              className="motion-safe:animate-fade-in flex items-center gap-3 py-3"
            >
              <img
                className="aspect-4/3 w-14 rounded object-cover"
                src={`/img/${item.image}.jpg`}
                alt=""
              />
              <div className="flex-1">
                <p>
                  {item.name} - {formatCurrency(item.price)}
                </p>
                <div className="mt-1 flex items-center gap-3">
                  <button
                    type="button"
                    className="size-6 rounded bg-gray-900 text-white transition hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 disabled:cursor-not-allowed disabled:bg-gray-400"
                    aria-label={`Quitar una unidad de ${item.name}`}
                    disabled={item.quantity <= MIN_ITEMS}
                    onClick={() => onDecrease(item.id)}
                  >
                    -
                  </button>
                  {item.quantity}
                  <button
                    type="button"
                    className="size-6 rounded bg-gray-900 text-white transition hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 disabled:cursor-not-allowed disabled:bg-gray-400"
                    aria-label={`Añadir una unidad de ${item.name}`}
                    disabled={item.quantity >= MAX_ITEMS}
                    onClick={() => onIncrease(item.id)}
                  >
                    +
                  </button>
                </div>
              </div>
              <p className="font-bold">
                {formatCurrency(item.price * item.quantity)}
              </p>
              <button
                type="button"
                className="size-6 rounded-full bg-red-600 text-xs font-bold text-white transition hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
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
