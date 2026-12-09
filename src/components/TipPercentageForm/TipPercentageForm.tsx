import { useState, type ChangeEvent } from 'react';
import { TIP_OPTIONS } from '../../hooks';
import { MAX_CUSTOM_TIP, MIN_CUSTOM_TIP, validateCustomTip } from '../../utils';

type TipPercentageFormProps = {
  tip: number;
  onTipChange: (tip: number) => void;
};

export const TipPercentageForm = ({
  tip,
  onTipChange,
}: TipPercentageFormProps) => {
  // What the customer is writing while it is not a valid tip yet. When it is
  // null, the field shows the current tip if it is not one of the buttons.
  const [draft, setDraft] = useState<string | null>(null);

  const isCustom =
    tip > 0 && !TIP_OPTIONS.some((option) => option.value === tip);
  const customValue = draft ?? (isCustom ? String(Math.round(tip * 100)) : '');
  const error = draft === null ? null : validateCustomTip(draft);

  const handleCustomChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    if (value === '') {
      setDraft(null);
      onTipChange(0);
    } else if (validateCustomTip(value)) {
      // An invalid value applies no tip, so the summary never shows a tip
      // different from what the field says.
      setDraft(value);
      onTipChange(0);
    } else {
      setDraft(null);
      onTipChange(Number(value) / 100);
    }
  };

  const handleOptionClick = (value: number) => {
    setDraft(null);
    onTipChange(value);
  };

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
            onClick={() => handleOptionClick(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <label htmlFor="custom-tip" className="font-bold text-stone-700">
          Otro porcentaje
        </label>
        <div className="mt-1 flex items-center gap-2">
          <input
            id="custom-tip"
            type="number"
            inputMode="numeric"
            min={MIN_CUSTOM_TIP}
            max={MAX_CUSTOM_TIP}
            step={1}
            value={customValue}
            onChange={handleCustomChange}
            aria-invalid={error !== null}
            aria-describedby={error ? 'custom-tip-error' : undefined}
            className="focus-visible:outline-brand-700 w-24 rounded-lg border-2 border-stone-300 px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-red-700"
          />
          <span aria-hidden="true" className="font-bold text-stone-700">
            %
          </span>
        </div>
        {error && (
          <p
            id="custom-tip-error"
            role="alert"
            className="mt-1 text-sm text-red-700"
          >
            {error}
          </p>
        )}
      </div>
    </div>
  );
};
