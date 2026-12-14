import { useState, useEffect } from 'react';
import { downloadTreePng, downloadTreeJson } from '../../utils/exportSprite';

const RESOLUTIONS = [64, 128, 256, 512];

export function ExportModal({ isOpen, onClose, config, pixelArt }) {
  const [resolution, setResolution] = useState(256);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md space-y-5 rounded-xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 id="export-modal-title" className="text-lg font-bold">
            Экспорт игрового спрайта
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно экспорта"
            className="rounded-md px-2 py-1 text-sm text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            ✕
          </button>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Разрешение текстуры (PNG с прозрачным фоном):
          </p>
          <div className="grid grid-cols-4 gap-2">
            {RESOLUTIONS.map((size) => (
              <button
                key={size}
                type="button"
                aria-pressed={resolution === size}
                onClick={() => setResolution(size)}
                className={`rounded-lg border py-2 font-mono text-xs font-semibold transition focus:outline-2 focus:outline-offset-2 focus:outline-emerald-500 ${
                  resolution === size
                    ? 'border-emerald-600 bg-emerald-700 text-white dark:bg-emerald-600'
                    : 'border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800'
                }`}
              >
                {size}×{size}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
          <button
            type="button"
            onClick={() => downloadTreePng(config, { resolution, pixelArt })}
            className="flex-1 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600 focus:outline-2 focus:outline-offset-2 focus:outline-emerald-500 dark:bg-emerald-600"
          >
            Скачать PNG ({resolution}px)
          </button>

          <button
            type="button"
            onClick={() => downloadTreeJson(config)}
            className="rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-semibold transition hover:bg-zinc-100 focus:outline-2 focus:outline-offset-2 focus:outline-emerald-500 dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            Конфиг JSON
          </button>
        </div>
      </div>
    </div>
  );
}