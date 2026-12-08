export const TipPercentageForm = () => {
  return (
    <div className="mt-8">
      <h3 className="text-2xl font-black">Propina:</h3>

      <div className="mt-3 flex">
        <button
          type="button"
          className="w-20 cursor-pointer border border-gray-500 py-2 transition hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
        >
          10 %
        </button>
        <button
          type="button"
          className="w-20 cursor-pointer border-y border-gray-500 py-2 transition hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
        >
          20 %
        </button>
        <button
          type="button"
          className="w-20 cursor-pointer border border-gray-500 py-2 transition hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600"
        >
          50 %
        </button>
      </div>
    </div>
  );
};
