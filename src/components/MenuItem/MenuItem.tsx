import type { MenuItem as MenuItemType } from '../../types';
import { formatCurrency } from '../../utils';

type MenuItemProps = {
  item: MenuItemType;
  onAdd: (item: MenuItemType) => void;
};

export const MenuItem = ({ item, onAdd }: MenuItemProps) => {
  const { name, price, image } = item;

  return (
    <button
      type="button"
      onClick={() => onAdd(item)}
      className="hover:ring-brand-500 focus-visible:outline-brand-700 flex w-full cursor-pointer flex-col overflow-hidden rounded-xl bg-white text-left shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2"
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
  );
};
