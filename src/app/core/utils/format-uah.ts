const UAH_FORMATTER = new Intl.NumberFormat('uk-UA', {
  style: 'currency',
  currency: 'UAH',
  maximumFractionDigits: 0,
});

export function formatUah(amount: number): string {
  return UAH_FORMATTER.format(amount);
}
