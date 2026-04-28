import { describe, it, expect } from 'vitest';
import { add, subtract, roundToMaxDecimals, isValidNumber, hasValidDecimal } from '../src/utils/arithmetic';

describe('arithmetic', () => {
  describe('add', () => {
    it('adds two positive numbers', () => {
      expect(add(2, 3)).toBe(5);
    });

    it('adds negative numbers', () => {
      expect(add(-2, -3)).toBe(-5);
    });

    it('adds positive and negative number', () => {
      expect(add(5, -3)).toBe(2);
    });

    it('handles zero', () => {
      expect(add(0, 5)).toBe(5);
      expect(add(5, 0)).toBe(5);
    });

    it('handles decimal numbers', () => {
      expect(add(0.1, 0.2)).toBeCloseTo(0.3);
    });
  });

  describe('subtract', () => {
    it('subtracts two positive numbers', () => {
      expect(subtract(5, 3)).toBe(2);
    });

    it('subtracts resulting in negative', () => {
      expect(subtract(2, 5)).toBe(-3);
    });

    it('handles zero', () => {
      expect(subtract(5, 0)).toBe(5);
      expect(subtract(0, 5)).toBe(-5);
    });

    it('handles decimal numbers', () => {
      expect(subtract(0.3, 0.1)).toBeCloseTo(0.2);
    });
  });

  describe('roundToMaxDecimals', () => {
    it('rounds to 10 decimals by default', () => {
      expect(roundToMaxDecimals(1.12345678901234)).toBe(1.123456789);
    });

    it('rounds to specified decimals', () => {
      expect(roundToMaxDecimals(1.123456, 4)).toBe(1.1235);
    });

    it('handles integer values', () => {
      expect(roundToMaxDecimals(5, 2)).toBe(5);
    });

    it('handles negative values', () => {
      expect(roundToMaxDecimals(-1.123456, 2)).toBe(-1.12);
    });
  });

  describe('isValidNumber', () => {
    it('returns true for valid numbers', () => {
      expect(isValidNumber('5')).toBe(true);
      expect(isValidNumber('-5')).toBe(true);
      expect(isValidNumber('0')).toBe(true);
      expect(isValidNumber('3.14')).toBe(true);
      expect(isValidNumber('-3.14')).toBe(true);
    });

    it('returns true for empty string and dash', () => {
      expect(isValidNumber('')).toBe(true);
      expect(isValidNumber('-')).toBe(true);
    });

    it('returns false for invalid values', () => {
      expect(isValidNumber('abc')).toBe(false);
      expect(isValidNumber('12.34.56')).toBe(false);
      expect(isValidNumber('Infinity')).toBe(false);
      expect(isValidNumber('NaN')).toBe(false);
    });
  });

  describe('hasValidDecimal', () => {
    it('returns true for numbers without decimals', () => {
      expect(hasValidDecimal('5')).toBe(true);
      expect(hasValidDecimal('-5')).toBe(true);
    });

    it('returns true for numbers with one decimal point', () => {
      expect(hasValidDecimal('5.5')).toBe(true);
      expect(hasValidDecimal('5.123456')).toBe(true);
    });

    it('returns false for numbers with multiple decimal points', () => {
      expect(hasValidDecimal('5.5.5')).toBe(false);
      expect(hasValidDecimal('5..5')).toBe(false);
    });

    it('returns true for empty string', () => {
      expect(hasValidDecimal('')).toBe(true);
    });
  });
});