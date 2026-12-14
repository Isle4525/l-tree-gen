import { useEffect, useRef } from 'react';
import { drawTreeOnCanvas } from '../../utils/lsystem';

export function TreeCanvas({
  config,
  size = 320,
  showGrid = true,
  pixelArt = false,
  precomputedSequence = null,
  className = '',
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!config) return;
    drawTreeOnCanvas(canvasRef.current, config, {
      showGrid,
      pixelArt,
      precomputedSequence,
    });
  }, [config, size, showGrid, pixelArt, precomputedSequence]);

  const description = config
    ? `Процедурное дерево: ${config.name || 'Без названия'}, сид ${config.id}, биом ${config.biome || 'Custom'}, глубина ${config.iterations}`
    : 'Пустой холст генератора деревьев';

  return (
    <div
      className={`inline-flex items-center justify-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100/80 dark:border-zinc-800 dark:bg-zinc-900/80 ${className}`}
    >
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        role="img"
        aria-label={description}
        className="block h-auto max-w-full"
        style={{ imageRendering: pixelArt ? 'pixelated' : 'auto' }}
      />
    </div>
  );
}