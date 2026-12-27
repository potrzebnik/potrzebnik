const plnFormat = new Intl.NumberFormat('pl-PL', {
  style: 'currency',
  currency: 'PLN',
  currencyDisplay: 'code',
  trailingZeroDisplay: 'stripIfInteger',
});

export function formatPrice(priceInGrosze: number) {
  return plnFormat.format(priceInGrosze / 100);
}
