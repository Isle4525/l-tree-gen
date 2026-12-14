import { createSeededRandom } from '../utils/prng';

export function turtle(config, sequence) {
  const {
    seed = config.id ?? '1042', angle = 25, iterations = 5, length = 6,
  } = config;
  const rand = createSeededRandom(seed);
  const baseStep = (Number(length) || 6) * (5 / Math.max(Number(iterations) || 1, 2));
  const baseAngleRad = ((Number(angle) || 25) * Math.PI) / 180;
  let x = 0;
  let y = 0;
  let currentAngle = -Math.PI / 2;
  let branchDepth = 0;
  const stack = [];
  const segments = [];

  for (const cmd of sequence) {
    if (cmd === 'F') {
      const step = baseStep * (0.85 + rand() * 0.3);
      const nextX = x + Math.cos(currentAngle) * step;
      const nextY = y + Math.sin(currentAngle) * step;
      segments.push({ x1: x, y1: y, x2: nextX, y2: nextY, depth: branchDepth });
      x = nextX;
      y = nextY;
    } else if (cmd === '+') {
      currentAngle += baseAngleRad * (0.9 + rand() * 0.2);
    } else if (cmd === '-') {
      currentAngle -= baseAngleRad * (0.9 + rand() * 0.2);
    } else if (cmd === '[') {
      stack.push({ x, y, currentAngle, branchDepth });
      branchDepth += 1;
    } else if (cmd === ']') {
      if (branchDepth >= 2) segments.push({ type: 'leaf', x, y, depth: branchDepth });
      const savedState = stack.pop();
      if (savedState) ({ x, y, currentAngle, branchDepth } = savedState);
    }
  }
  return segments;
}
