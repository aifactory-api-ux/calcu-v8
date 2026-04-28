export function add(a: number, b: number): number {
  return a + b;
}

export function subtract(a: number, b: number): number {
  return a - b;
}

export function roundToMaxDecimals(value: number, maxDecimals: number = 10): number {
  const factor = Math.pow(10, maxDecimals);
  return Math.round(value * factor) / factor;
}

export function isValidNumber(value: string): boolean {
  if (value === '' || value === '-') return true;
  if (!hasValidDecimal(value)) return false;
  const num = parseFloat(value);
  return !isNaN(num) && isFinite(num);
}

export function hasValidDecimal(value: string): boolean {
  const decimalCount = (value.match(/\./g) || []).length;
  return decimalCount <= 1;
}