import { turtle } from '../domain/turtle';
import { renderSegments } from '../infra/canvasRenderer';
import { DEFAULT_TREE } from '../domain/defaults';

const MAX_STRING_LENGTH = 80000;
const ALLOWED_CHARS_REGEX = /^[FXY+\-[\]]+$/;

// 1.  L-системы on N iteration
export function expandLSystem(axiom, rules = {}, iterations = 4) {
  let current = String(axiom || 'F');
  const safeIterations = Math.min(Math.max(Number(iterations) || 1, 1), 7);

  for (let step = 0; step < safeIterations; step += 1) {
    let next = '';
    for (let i = 0; i < current.length; i += 1) {
      const char = current[i];
      next += rules[char] ?? char;

      // Предохранитель от экспоненциального переполнения памяти
      if (next.length > MAX_STRING_LENGTH) {
        return next.slice(0, MAX_STRING_LENGTH);
      }
    }
    current = next;
  }

  return current;
}

// 2. check of correctly axioms and rules(and used on /create)
export function validateLSystem(axiom, rules) {
  if (!axiom || !axiom.trim()) {
    return { valid: false, error: 'Аксиома не может быть пустой' };
  }

  if (!ALLOWED_CHARS_REGEX.test(axiom.trim())) {
    return {
      valid: false,
      error: 'Аксиома содержит недопустимые символы (разрешены F, X, Y, +, -, [, ])',
    };
  }

  const entries = Object.entries(rules || {}).filter(([, val]) => val !== '');
  if (entries.length === 0) {
    return { valid: false, error: 'Добавьте хотя бы одно правило генерации' };
  }

  for (const [key, value] of entries) {
    if (!/^[FXY]$/.test(key)) {
      return { valid: false, error: `Ключ правила "${key}" должен быть символом F, X или Y` };
    }

    if (!ALLOWED_CHARS_REGEX.test(value.trim())) {
      return {
        valid: false,
        error: `Правило для "${key}" содержит недопустимые символы`,
      };
    }

    // check of pair [ and ]
    let depth = 0;
    for (let i = 0; i < value.length; i += 1) {
      if (value[i] === '[') depth += 1;
      if (value[i] === ']') depth -= 1;

      if (depth < 0) {
        return {
          valid: false,
          error: `Лишняя закрывающая скобка "]" в правиле для "${key}"`,
        };
      }
    }

    if (depth !== 0) {
      return {
        valid: false,
        error: `Незакрытая скобка "[" в правиле для "${key}"`,
      };
    }
  }

  return { valid: true, error: null };
}

// 3. paint tree on Canvas (turtle graphic)
export function drawTreeOnCanvas(canvas, config, options = {}) {
  if (!canvas || !config) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  config = { ...DEFAULT_TREE, ...config, seed: config.seed ?? config.id ?? DEFAULT_TREE.seed };
  const { axiom, rules, iterations } = config;

  const {
    showGrid = false,
    pixelArt = false,
    precomputedSequence = null,
  } = options;

  const width = canvas.width;
  const height = canvas.height;

  ctx.clearRect(0, 0, width, height);
  ctx.imageSmoothingEnabled = !pixelArt;

  // cordinate grid (at expoort to PNG will off)
  if (showGrid) {
    const gridStep = Math.max(16, Math.floor(width / 16));
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
    ctx.lineWidth = 1;

    for (let gx = gridStep; gx < width; gx += gridStep) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, height);
      ctx.stroke();
    }
    for (let gy = gridStep; gy < height; gy += gridStep) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(width, gy);
      ctx.stroke();
    }
  }

  const sequence = precomputedSequence || expandLSystem(axiom, rules, iterations);
  renderSegments(ctx, turtle(config, sequence), config, { pixelArt });
}
