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
      className="flex w-full cursor-pointer flex-col overflow-hidden rounded-lg border border-gray-300 bg-white text-left transition hover:border-teal-500 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
    >
      <img
        className="aspect-4/3 w-full object-cover"
        src={`/img/${image}.jpg`}
        alt=""
      />
      <span className="flex flex-1 flex-col justify-between gap-2 p-3">
        <span className="text-gray-700">{name}</span>
        <span className="font-bold text-gray-900">{formatCurrency(price)}</span>
      </span>
    </button>
  );
};
