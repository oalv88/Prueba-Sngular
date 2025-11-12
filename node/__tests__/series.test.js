import { describe, it, expect } from 'vitest';
import { Series } from '../src/series.js';

const inputs = [1,2,3,4,5,6,7,8,9,10];
const expected = [1,1,2,3,5,8,13,21,34,55];

describe('Series.nth – Fibonacci', () => {
  it('lanza error si n < 1 o no entero', () => {
    expect(() => Series.nth(0)).toThrow();
    expect(() => Series.nth(1.2)).toThrow();
    expect(() => Series.nth(-5)).toThrow();
  });

  it('calcula correctamente los 10 primeros términos', () => {
    const out = inputs.map(Series.nth);
    expect(out).toEqual(expected);
  });

  it('soporta un n grande (100)', () => {
    const val = Series.nth(100);
    expect(String(val).startsWith('3542248')).toBe(true);
  });
});
