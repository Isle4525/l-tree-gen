import { describe, it, expect } from 'vitest';
import { createSeededRandom } from '../utils/prng';
import { expandLSystem, validateLSystem } from '../utils/lsystem';

describe('L-System & PRNG core utilities', () => {
  it('generates deterministic sequence for the same seed', () => {
    const randA1 = createSeededRandom('1042');
    const randA2 = createSeededRandom('1042');
    const randB = createSeededRandom('9999');

    const seqA1 = [randA1(), randA1(), randA1()];
    const seqA2 = [randA2(), randA2(), randA2()];
    const seqB = [randB(), randB(), randB()];

    expect(seqA1).toEqual(seqA2);
    expect(seqA1).not.toEqual(seqB);
    seqA1.forEach((num) => {
      expect(num).toBeGreaterThanOrEqual(0);
      expect(num).toBeLessThan(1);
    });
  });

  it('expands L-system axiom according to rules and iterations', () => {
    const rules = { F: 'F+F' };
    expect(expandLSystem('F', rules, 1)).toBe('F+F');
    expect(expandLSystem('F', rules, 2)).toBe('F+F+F+F');
  });

  it('validates L-system syntax and bracket balance', () => {
    expect(validateLSystem('X', { X: 'F[+X][-X]', F: 'FF' })).toEqual({
      valid: true,
      error: null,
    });

    const unclosed = validateLSystem('F', { F: 'F[+F' });
    expect(unclosed.valid).toBe(false);
    expect(unclosed.error).toBeTruthy();

    const invalidChar = validateLSystem('F', { F: 'F+Z' });
    expect(invalidChar.valid).toBe(false);
  });
});