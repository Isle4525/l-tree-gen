import { createSeededRandom } from './prng';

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

  const {
    id = '1042',
    axiom = 'X',
    rules = { X: 'F+[[X]-X]-F[-FX]+X', F: 'FF' },
    angle = 25,
    iterations = 5,
    length = 6,
    trunkColor = '#5c4033',
    leafColor = '#2d6a4f',
  } = config;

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
  const rand = createSeededRandom(id);

  // scale releatively  basic size 320px, 64px and 512px look identity
  const scale = width / 320;
  const baseStep = (Number(length) || 6) * scale * (5 / Math.max(Number(iterations) || 1, 2));
  const baseAngleRad = ((Number(angle) || 25) * Math.PI) / 180;

  let x = width / 2;
  let y = height * 0.94;
  let currentAngle = -Math.PI / 2; // Направление строго вверх
  let branchDepth = 0;
  const stack = [];

  ctx.lineCap = pixelArt ? 'butt' : 'round';

  for (let i = 0; i < sequence.length; i += 1) {
    const cmd = sequence[i];

    if (cmd === 'F') {
      const step = baseStep * (0.85 + rand() * 0.3);
      const nextX = x + Math.cos(currentAngle) * step;
      const nextY = y + Math.sin(currentAngle) * step;

      ctx.strokeStyle = branchDepth >= 3 ? leafColor : trunkColor;
      ctx.lineWidth = Math.max(1, (6 - branchDepth * 0.85) * scale);

      ctx.beginPath();
      ctx.moveTo(pixelArt ? Math.round(x) : x, pixelArt ? Math.round(y) : y);
      ctx.lineTo(pixelArt ? Math.round(nextX) : nextX, pixelArt ? Math.round(nextY) : nextY);
      ctx.stroke();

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
      // draw leaffs 
      if (branchDepth >= 2) {
        const radius = Math.max(1.5, 2.6 * scale);
        ctx.fillStyle = leafColor;

        if (pixelArt) {
          ctx.fillRect(
            Math.round(x - radius),
            Math.round(y - radius),
            Math.ceil(radius * 2),
            Math.ceil(radius * 2),
          );
        } else {
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const savedState = stack.pop();
      if (savedState) {
        x = savedState.x;
        y = savedState.y;
        currentAngle = savedState.currentAngle;
        branchDepth = savedState.branchDepth;
      }
    }
  }
}