import { describe, expect, it } from 'vitest';
import { turtle } from '../domain/turtle';

describe('turtle geometry', () => {
  it('returns deterministic geometry without a DOM or canvas', () => {
    const config = { seed: 'oak', angle: 90, iterations: 2, length: 4 };
    const segments = turtle(config, 'F[+F]F');
    expect(segments).toHaveLength(3);
    expect(segments[0].x1).toBe(0);
    expect(segments[0].y2).toBeLessThan(0);
    expect(segments[1].depth).toBe(1);
    expect(segments).toEqual(turtle(config, 'F[+F]F'));
  });
});
