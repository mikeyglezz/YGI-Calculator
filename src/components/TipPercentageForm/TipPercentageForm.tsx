const tipOptions = [
  { value: 0.1, label: '10 %' },
  { value: 0.2, label: '20 %' },
  { value: 0.5, label: '50 %' },
];

type TipPercentageFormProps = {
  tip: number;
  onTipChange: (tip: number) => void;
};

export const TipPercentageForm = ({
  tip,
  onTipChange,
}: TipPercentageFormProps) => {
  return (
    <div className="mt-8">
      <h3 className="text-2xl font-black">Propina:</h3>

      <div className="mt-3 flex w-fit divide-x divide-gray-500 border border-gray-500">
        {tipOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`w-20 cursor-pointer py-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 ${tip === option.value ? 'bg-gray-900 font-bold text-white' : 'hover:bg-gray-100'}`}
            aria-pressed={tip === option.value}
            onClick={() => onTipChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};
