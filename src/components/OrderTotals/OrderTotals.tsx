export const OrderTotals = () => {
  return (
    <div className="mt-8">
      <div className="rounded-lg border border-gray-500 p-4">
        <h3 className="text-xl font-black">Resumen</h3>
        <p className="mt-3 flex justify-between">
          Subtotal a pagar <span>60,00 €</span>
        </p>
        <p className="mt-2 flex justify-between">
          Propina <span>0,00 €</span>
        </p>
        <p className="mt-3 flex justify-between border-t border-gray-500 pt-3 text-xl">
          Total a pagar <span className="font-black">60,00 €</span>
        </p>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3">
        <button
          type="button"
          className="cursor-pointer rounded border border-gray-500 py-3 transition hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
        >
          Vaciar Orden
        </button>
        <button
          type="button"
          className="cursor-pointer rounded bg-gray-900 py-3 font-bold text-white transition hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
        >
          Pagar
        </button>
      </div>
    </div>
  );
};
