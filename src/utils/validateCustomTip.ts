/** Smallest custom tip accepted, in percent. */
export const MIN_CUSTOM_TIP = 1;

/** Largest custom tip accepted, in percent. */
export const MAX_CUSTOM_TIP = 100;

/**
 * Validates the custom tip the customer writes, in percent.
 *
 * @example
 * ```ts
 * validateCustomTip('15'); // null
 * validateCustomTip('150'); // 'Escribe un número entero entre 1 y 100.'
 * ```
 *
 * @param value - The text of the field, as the input gives it.
 * @returns `null` when the value is valid, or the message to show the user.
 */
export const validateCustomTip = (value: string): string | null => {
  const percent = Number(value);

  if (
    value.trim() === '' ||
    !Number.isInteger(percent) ||
    percent < MIN_CUSTOM_TIP ||
    percent > MAX_CUSTOM_TIP
  ) {
    return `Escribe un número entero entre ${MIN_CUSTOM_TIP} y ${MAX_CUSTOM_TIP}.`;
  }

  return null;
};
