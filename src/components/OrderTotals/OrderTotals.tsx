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
      <div className="bg-brand-50 rounded-xl p-5">
        <h3 className="text-xl font-black text-stone-900">Resumen</h3>
        <p className="mt-3 flex justify-between text-stone-700">
          Subtotal a pagar <span>{formatCurrency(subtotal)}</span>
        </p>
        <p className="mt-2 flex justify-between text-stone-700">
          Propina <span>{formatCurrency(tipAmount)}</span>
        </p>
        <p className="border-brand-100 mt-3 flex justify-between border-t pt-3 text-xl text-stone-900">
          Total a pagar{' '}
          <span className="text-brand-700 font-black">
            {formatCurrency(total)}
          </span>
        </p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          className="focus-visible:outline-brand-700 cursor-pointer rounded-xl border-2 border-stone-300 py-3 font-bold text-stone-700 transition hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent"
          disabled={isEmpty}
          onClick={onClear}
        >
          Vaciar Orden
        </button>
        <button
          type="button"
          className="bg-brand-700 hover:bg-brand-800 focus-visible:outline-brand-700 disabled:hover:bg-brand-700 cursor-pointer rounded-xl py-3 font-bold text-white shadow-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={isEmpty}
          onClick={() => onPay(total)}
        >
          Pagar
        </button>
      </div>

      <p
        className="mt-6 text-center font-bold text-emerald-700"
        aria-live="polite"
      >
        {paidTotal !== null &&
          `Pedido realizado. Total pagado: ${formatCurrency(paidTotal)}`}
      </p>
    </div>
  );
};
