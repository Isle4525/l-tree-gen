import { useEffect, useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { TreeCanvas } from '../components/tree/TreeCanvas';
import { downloadTreePng } from '../utils/exportSprite';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useApp } from '../context/AppContext';
import { DEFAULT_TREE } from '../domain/defaults';

export function HomePage() {
  const [storedTree, setTree] = useLocalStorage('seedbranch_quick_tree', DEFAULT_TREE);
  const tree = { ...DEFAULT_TREE, ...storedTree, seed: storedTree.seed ?? storedTree.id ?? DEFAULT_TREE.seed };
  const { preferences, updatePreference } = useApp();
  const [randomKeyEnabled, setRandomKeyEnabled] = useState(true);

  const handleRandomSeed = useCallback(() => {
    const randomSeed = String(Math.floor(1000 + Math.random() * 9000));
    setTree((prev) => ({ ...prev, seed: randomSeed }));
  }, [setTree]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!randomKeyEnabled || event.target.matches('input, textarea, select, button, [contenteditable="true"]')) {
        return;
      }
      if (event.key.toLowerCase() === 'r') {
        handleRandomSeed();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleRandomSeed, randomKeyEnabled]);

  return (
    <section className="grid items-center gap-8 py-4 md:grid-cols-2">
      <div className="space-y-4">
        <span className="inline-block rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          L-System Sprite Engine
        </span>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Процедурные 2D-деревья по детерминированному сиду
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Создавайте процедурные L-системные деревья для 2D-игр и экспортируйте результат в прозрачный PNG-спрайт.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleRandomSeed}
            className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:bg-emerald-700"
          >
            Случайный сид (#{tree.seed})
          </button>

          <Link
            to={`/tree/${tree.id}`}
            state={{ tree }}
            className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold transition hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
          >
            Открыть в редакторе
          </Link>

          <button
            type="button"
            onClick={() =>
              downloadTreePng(tree, { resolution: 256, pixelArt: preferences.pixelArt })
            }
            className="rounded-lg px-3 py-2 text-sm font-semibold text-emerald-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:text-emerald-400"
          >
            Быстрый PNG
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-5 pt-1">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={preferences.pixelArt}
              onChange={(e) => updatePreference('pixelArt', e.target.checked)}
              className="h-4 w-4 rounded border-zinc-300 text-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
            />
            Режим Pixel-Art
          </label>

          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={preferences.showGrid}
              onChange={(e) => updatePreference('showGrid', e.target.checked)}
              className="h-4 w-4 rounded border-zinc-300 text-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
            />
            Сетка холста
          </label>
        </div>

        <p className="text-xs text-zinc-500">
          <label className="inline-flex cursor-pointer items-center gap-2">
            <input type="checkbox" checked={randomKeyEnabled} onChange={(event) => setRandomKeyEnabled(event.target.checked)} />
            Клавиша R меняет сид
          </label>
        </p>
      </div>

      <div className="flex flex-col items-center gap-3">
        <TreeCanvas
          config={tree}
          size={360}
          showGrid={preferences.showGrid}
          pixelArt={preferences.pixelArt}
        />
        <p className="font-mono text-xs text-zinc-500">
          Seed: #{tree.seed} · Угол: {tree.angle}° · Итераций: {tree.iterations}
        </p>
      </div>
    </section>
  );
}
