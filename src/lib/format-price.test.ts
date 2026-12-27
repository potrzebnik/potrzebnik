import { describe, expect, it } from 'vitest';

import { formatPrice } from './format-price';

describe('formatPrice', () => {
  it.each([
    [15000, '150\u00a0PLN'],
    [7050, '70,50\u00a0PLN'],
    [5, '0,05\u00a0PLN'],
  ])('formats %i grosze', (priceInGrosze, expected) => {
    expect(formatPrice(priceInGrosze)).toBe(expected);
  });
});
