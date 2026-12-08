export function normalizeFlightNumber(flightNumber: string): string {
  return flightNumber.replace(/[\s-]/g, '').toUpperCase();
}

export function validateFlightNumber(flightNumber: string): boolean {
  // IATA flight numbers: a 2-3 character airline code followed by 1-4 digits.
  return /^[A-Z0-9]{2,3}\d{1,4}$/.test(normalizeFlightNumber(flightNumber));
}
