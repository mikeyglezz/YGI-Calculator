/**
 * Formats an amount in euros with the Spanish format.
 *
 * @example
 * ```ts
 * formatCurrency(60); // '60,00 €'
 * ```
 *
 * @param amount - The amount in euros.
 * @returns The amount with two decimals and the euro sign.
 */
export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(
    amount
  );
