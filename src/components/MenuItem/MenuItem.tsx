import { Link } from 'react-router';
import type { MenuItem as MenuItemType } from '../../types';
import { formatCurrency } from '../../utils';

type MenuItemProps = {
  item: MenuItemType;
  onAdd: (item: MenuItemType) => void;
};

export const MenuItem = ({ item, onAdd }: MenuItemProps) => {
  const { id, name, price, image } = item;

  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-lg">
      <button
        type="button"
        onClick={() => onAdd(item)}
        className="focus-visible:outline-brand-700 flex w-full flex-1 cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:-outline-offset-2"
      >
        <img
          className="aspect-4/3 w-full object-cover"
          src={`/img/${image}.jpg`}
          alt=""
        />
        <span className="flex flex-1 flex-col justify-between gap-2 p-3">
          <span className="text-stone-700">{name}</span>
          <span className="text-brand-700 font-black">
            {formatCurrency(price)}
          </span>
        </span>
      </button>
      <Link
        to={`/productos/${id}`}
        className="focus-visible:outline-brand-700 border-t border-stone-100 px-3 py-2 text-sm font-bold text-stone-600 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2"
      >
        Ver detalle <span className="sr-only">de {name}</span>
      </Link>
    </article>
  );
};
