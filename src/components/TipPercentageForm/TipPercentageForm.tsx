import { TIP_OPTIONS } from '../../hooks';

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
      <h3 className="text-2xl font-black text-stone-900">Propina:</h3>

      <div className="mt-3 flex w-fit gap-1 rounded-xl bg-stone-100 p-1">
        {TIP_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`focus-visible:outline-brand-700 w-20 cursor-pointer rounded-lg py-2 font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 ${tip === option.value ? 'bg-brand-700 text-white shadow' : 'text-stone-700 hover:bg-white'}`}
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
