import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchPresetById } from '../api/presetsApi';
import { expandLSystem } from '../utils/lsystem';
import { TreeCanvas } from '../components/tree/TreeCanvas';
import { Inspector } from '../components/tree/Inspector';
import { ParameterSlider } from '../components/tree/ParameterSlider';
import { ExportModal } from '../components/modal/ExportModal';
import { useApp } from '../context/AppContext';

const FALLBACK_TEMPLATE = {
  name: 'Процедурный образец',
  biome: 'Custom',
  axiom: 'X',
  rules: {
    X: 'F+[[X]-X]-F[-FX]+X',
    F: 'FF',
  },
  angle: 25,
  iterations: 5,
  length: 6,
  trunkColor: '#5c4033',
  leafColor: '#2d6a4f',
};

export default function EditorPage() {
  const { id } = useParams();
  const { preferences, updatePreference, toggleSaved, isSaved } = useApp();

  const [tree, setTree] = useState({ id: id || '1042', ...FALLBACK_TEMPLATE });
  const [status, setStatus] = useState('loading');
  const [isExportOpen, setIsExportOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPreset() {
      setStatus('loading');
      try {
        const data = await fetchPresetById(id, controller.signal);
        if (data) {
          setTree(data);
        } else {
          // Если такого ID нет в db.json, используем его как новый сид
          setTree({ id: id || '1042', ...FALLBACK_TEMPLATE });
        }
        setStatus('ready');
      } catch (err) {
        if (err.name === 'AbortError') return;
        // При недоступности сервера даем работать в автономном режиме по сиду
        setTree({ id: id || '1042', ...FALLBACK_TEMPLATE });
        setStatus('offline');
      }
    }

    loadPreset();
    return () => controller.abort();
  }, [id]);

  // Оптимизация F9: кэшируем тяжелую развертку строки L-системы
  const precomputedSequence = useMemo(
    () => expandLSystem(tree.axiom, tree.rules, tree.iterations),
    [tree.axiom, tree.rules, tree.iterations],
  );

  const updateField = (field, value) => {
    setTree((prev) => ({ ...prev, [field]: value }));
  };

  const saved = isSaved(tree.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            to="/presets"
            className="text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            ← Вернуться в каталог
          </Link>
          <h1 className="mt-1 text-2xl font-bold">
            {tree.name}{' '}
            <span className="font-mono text-base font-normal text-zinc-500">
              #{tree.id}
            </span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            aria-pressed={saved}
            onClick={() => toggleSaved(tree.id)}
            className={`rounded-lg border px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
              saved
                ? 'border-emerald-600 bg-emerald-700 text-white dark:bg-emerald-700'
                : 'border-zinc-300 bg-white hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800'
            }`}
          >
            {saved ? 'В паке ✓' : '+ В мой пак'}
          </button>

          <button
            type="button"
            onClick={() => setIsExportOpen(true)}
            className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:bg-emerald-700"
          >
            Экспорт спрайта
          </button>
        </div>
      </div>

      {status === 'offline' && (
        <p className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-300">
          Локальный API недоступен — редактор работает в автономном режиме по сиду #{tree.id}.
        </p>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[340px_1fr]">
        <Inspector defaultOpenSections={['seed', 'geometry', 'appearance']}>
          <Inspector.Section sectionKey="seed" title="Сид генерации">
            <div className="space-y-2">
              <label
                htmlFor="editor-seed-input"
                className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                Строка или число сида
              </label>
              <div className="flex gap-2">
                <input
                  id="editor-seed-input"
                  type="text"
                  value={tree.id}
                  onChange={(e) => updateField('id', e.target.value)}
                  className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-1.5 font-mono text-sm focus-visible:border-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-700"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateField('id', String(Math.floor(1000 + Math.random() * 9000)))
                  }
                  className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-semibold hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-700 dark:hover:bg-zinc-800"
                >
                  Рандом
                </button>
              </div>
            </div>
          </Inspector.Section>

          <Inspector.Section sectionKey="geometry" title="Геометрия L-системы">
            <ParameterSlider
              label="Угол ветвления"
              value={tree.angle}
              min={5}
              max={90}
              unit="°"
              onChange={(val) => updateField('angle', val)}
            />
            <ParameterSlider
              label="Глубина итераций"
              value={tree.iterations}
              min={1}
              max={6}
              onChange={(val) => updateField('iterations', val)}
            />
            <ParameterSlider
              label="Длина сегмента"
              value={tree.length}
              min={2}
              max={14}
              unit="px"
              onChange={(val) => updateField('length', val)}
            />
          </Inspector.Section>

          <Inspector.Section sectionKey="appearance" title="Палитра и рендер">
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1 text-xs">
                <span className="block font-medium text-zinc-700 dark:text-zinc-300">
                  Цвет ствола
                </span>
                <input
                  type="color"
                  value={tree.trunkColor}
                  onChange={(e) => updateField('trunkColor', e.target.value)}
                  className="h-9 w-full cursor-pointer rounded border border-zinc-300 bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-700"
                />
              </label>

              <label className="space-y-1 text-xs">
                <span className="block font-medium text-zinc-700 dark:text-zinc-300">
                  Цвет листвы
                </span>
                <input
                  type="color"
                  value={tree.leafColor}
                  onChange={(e) => updateField('leafColor', e.target.value)}
                  className="h-9 w-full cursor-pointer rounded border border-zinc-300 bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-700"
                />
              </label>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300">
                <input
                  type="checkbox"
                  checked={preferences.pixelArt}
                  onChange={(e) => updatePreference('pixelArt', e.target.checked)}
                  className="h-4 w-4 rounded border-zinc-300 text-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
                />
                Режим Pixel-Art
              </label>

              <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300">
                <input
                  type="checkbox"
                  checked={preferences.showGrid}
                  onChange={(e) => updatePreference('showGrid', e.target.checked)}
                  className="h-4 w-4 rounded border-zinc-300 text-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
                />
                Показывать сетку
              </label>
            </div>
          </Inspector.Section>
        </Inspector>

        <div className="flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <TreeCanvas
            config={tree}
            size={420}
            showGrid={preferences.showGrid}
            pixelArt={preferences.pixelArt}
            precomputedSequence={precomputedSequence}
          />
          <p className="mt-3 font-mono text-xs text-zinc-500">
            Длина L-строки: {precomputedSequence.length.toLocaleString()} символов · Биом: {tree.biome}
          </p>
        </div>
      </div>

      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        config={tree}
        pixelArt={preferences.pixelArt}
      />
    </div>
  );
}
