import { describe, expect, test } from 'bun:test';
import { normalizeFlightNumber, validateFlightNumber } from './flight-number';

describe('flight number normalization', () => {
  test('accepts a flight number with a space, such as AA 1', () => {
    expect(validateFlightNumber('AA 1')).toBe(true);
    expect(normalizeFlightNumber('AA 1')).toBe('AA1');
  });

  test('normalizes hyphens, whitespace, and lowercase letters', () => {
    expect(normalizeFlightNumber(' ua-1234 ')).toBe('UA1234');
    expect(validateFlightNumber(' ua-1234 ')).toBe(true);
  });

  test('rejects values without the required numeric flight number', () => {
    expect(validateFlightNumber('American Airlines')).toBe(false);
    expect(validateFlightNumber('AA')).toBe(false);
  });
});
