import type { OrderItem } from '../../types';
import { formatCurrency } from '../../utils';

type OrderTotalsProps = {
  order: OrderItem[];
  tip: number;
  paidTotal: number | null;
  onClear: () => void;
  onPay: (total: number) => void;
};

export const OrderTotals = ({
  order,
  tip,
  paidTotal,
  onClear,
  onPay,
}: OrderTotalsProps) => {
  const isEmpty = order.length === 0;
  const subtotal = order.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const tipAmount = subtotal * tip;
  const total = subtotal + tipAmount;

  return (
    <div className="mt-8">
      <div className="rounded-lg border border-gray-500 p-4">
        <h3 className="text-xl font-black">Resumen</h3>
        <p className="mt-3 flex justify-between">
          Subtotal a pagar <span>{formatCurrency(subtotal)}</span>
        </p>
        <p className="mt-2 flex justify-between">
          Propina <span>{formatCurrency(tipAmount)}</span>
        </p>
        <p className="mt-3 flex justify-between border-t border-gray-500 pt-3 text-xl">
          Total a pagar{' '}
          <span className="font-black">{formatCurrency(total)}</span>
        </p>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          className="cursor-pointer rounded border border-gray-500 py-3 transition hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={isEmpty}
          onClick={onClear}
        >
          Vaciar Orden
        </button>
        <button
          type="button"
          className="cursor-pointer rounded bg-gray-900 py-3 font-bold text-white transition hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={isEmpty}
          onClick={() => onPay(total)}
        >
          Pagar
        </button>
      </div>

      <p
        className="mt-6 text-center font-bold text-teal-700"
        aria-live="polite"
      >
        {paidTotal !== null &&
          `Pedido realizado. Total pagado: ${formatCurrency(paidTotal)}`}
      </p>
    </div>
  );
};
