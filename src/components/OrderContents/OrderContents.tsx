import { useState } from 'react';

export const OrderContents = () => {
  const [order] = useState([]);

  return (
    <div>
      <div className="flex items-center gap-3">
        <h2 id="order-title" className="text-4xl font-black">
          Orden
        </h2>
        <span className="rounded-full border border-gray-500 px-3 text-sm font-bold">
          {order.length} items
        </span>
      </div>

      {order.length === 0 ? (
        <div className="mt-10 text-center">
          <p>Tu orden está vacía</p>
          <p className="mt-1 text-sm text-gray-500">
            Añade productos desde el menú
          </p>
        </div>
      ) : (
        <ul className="mt-6 divide-y divide-gray-300 border-y border-gray-300">
          <li className="flex items-center gap-3 py-3">
            <img
              className="aspect-4/3 w-14 rounded object-cover"
              src="/img/pizza_chica.jpg"
              alt=""
            />
            <div className="flex-1">
              <p>Pizza a la Leña Chica - 30,00 €</p>
              <div className="mt-1 flex items-center gap-3">
                <button
                  type="button"
                  className="size-6 rounded bg-gray-900 text-white transition hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 disabled:cursor-not-allowed disabled:bg-gray-400"
                  aria-label="Quitar una unidad de Pizza a la Leña Chica"
                >
                  -
                </button>
                2
                <button
                  type="button"
                  className="size-6 rounded bg-gray-900 text-white transition hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 disabled:cursor-not-allowed disabled:bg-gray-400"
                  aria-label="Añadir una unidad de Pizza a la Leña Chica"
                >
                  +
                </button>
              </div>
            </div>
            <p className="font-bold">60,00 €</p>
            <button
              type="button"
              className="size-6 rounded-full bg-red-600 text-xs font-bold text-white transition hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
              aria-label="Eliminar Pizza a la Leña Chica de la orden"
            >
              X
            </button>
          </li>
        </ul>
      )}
    </div>
  );
};
