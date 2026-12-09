import { Link, useLoaderData } from 'react-router';
import { useOrderContext } from '../../context';
import { MAX_ITEMS } from '../../hooks';
import type { productLoader } from '../../loaders';
import { formatCurrency } from '../../utils';

export const ProductDetail = () => {
  const product = useLoaderData<typeof productLoader>();
  const { order, addItem } = useOrderContext();
  const { name, price, image } = product;

  const quantity = order.find((item) => item.id === product.id)?.quantity ?? 0;

  return (
    <article className="mx-auto grid max-w-4xl items-center gap-8 md:grid-cols-2">
      <img
        className="aspect-4/3 w-full rounded-2xl object-cover shadow-sm"
        src={`/img/${image}.jpg`}
        alt={name}
      />
      <div>
        <h2 className="text-4xl font-black text-stone-900">{name}</h2>
        <p className="text-brand-700 mt-4 text-3xl font-black">
          {formatCurrency(price)}
        </p>
        <button
          type="button"
          disabled={quantity >= MAX_ITEMS}
          onClick={() => addItem(product)}
          className="bg-brand-700 hover:bg-brand-800 focus-visible:outline-brand-700 mt-6 w-full cursor-pointer rounded-xl px-6 py-3 font-bold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40 md:w-auto"
        >
          Añadir a la orden
        </button>
        <p aria-live="polite" className="mt-3 text-stone-600">
          {quantity > 0 && `Tienes ${quantity} en la orden.`}
        </p>
        <Link
          to="/"
          className="focus-visible:outline-brand-700 text-brand-700 mt-6 inline-block font-bold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Volver al menú
        </Link>
      </div>
    </article>
  );
};
