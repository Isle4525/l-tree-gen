import { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { fetchPresetById } from '../api/presetsApi';
import { expandLSystem } from '../utils/lsystem';
import { TreeCanvas } from '../components/tree/TreeCanvas';
import { Inspector } from '../components/tree/Inspector';
import { ParameterSlider } from '../components/tree/ParameterSlider';
import { ExportModal } from '../components/modal/ExportModal';
import { useApp } from '../context/AppContext';
import { DEFAULT_TREE } from '../domain/defaults';
import { useAsync } from '../hooks/useAsync';

export default function EditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { preferences, updatePreference, toggleSaved, isSaved } = useApp();

  const { data, loading, error } = useAsync((signal) => fetchPresetById(id, signal), [id]);
  const navigationTree = location.state?.tree?.id === id ? location.state.tree : null;
  const sourceTree = data ?? navigationTree;
  const tree = sourceTree ? { ...DEFAULT_TREE, ...sourceTree, seed: sourceTree.seed ?? sourceTree.id } : DEFAULT_TREE;
  const [isExportOpen, setIsExportOpen] = useState(false);

  useEffect(() => {
    if (!loading && !error && data === null && !navigationTree) navigate('/404', { replace: true });
  }, [data, error, loading, navigate, navigationTree]);

  // Keep form edits reactive while preserving the loaded record as local editor state.
  const [editedTree, setEditedTree] = useState(null);
  const currentTree = editedTree && editedTree.id === tree.id ? editedTree : tree;
  const changeField = (field, value) => setEditedTree((current) => ({ ...(current && current.id === tree.id ? current : tree), [field]: value }));
  const activeTree = currentTree;
  const precomputedSequence = useMemo(
    () => expandLSystem(activeTree.axiom, activeTree.rules, activeTree.iterations),
    [activeTree.axiom, activeTree.rules, activeTree.iterations],
  );

  if (loading) return <p role="status" className="py-12 text-center">Загрузка пресета…</p>;
  if (error && !navigationTree) return <p role="alert" className="py-12 text-center">Не удалось загрузить пресет. Проверьте подключение к API.</p>;
  if (!sourceTree) return null;
  const saved = isSaved(activeTree.id);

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
            {activeTree.name}{' '}
            <span className="font-mono text-base font-normal text-zinc-500">
              #{activeTree.id}
            </span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            aria-pressed={saved}
            onClick={() => toggleSaved(activeTree.id)}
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
                  value={activeTree.seed}
                  onChange={(e) => changeField('seed', e.target.value)}
                  className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-1.5 font-mono text-sm focus-visible:border-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-700"
                />
                <button
                  type="button"
                  onClick={() =>
                    changeField('seed', String(Math.floor(1000 + Math.random() * 9000)))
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
              value={activeTree.angle}
              min={5}
              max={90}
              unit="°"
              onChange={(val) => changeField('angle', val)}
            />
            <ParameterSlider
              label="Глубина итераций"
              value={activeTree.iterations}
              min={1}
              max={6}
              onChange={(val) => changeField('iterations', val)}
            />
            <ParameterSlider
              label="Длина сегмента"
              value={activeTree.length}
              min={2}
              max={14}
              unit="px"
              onChange={(val) => changeField('length', val)}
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
                  value={activeTree.trunkColor}
                  onChange={(e) => changeField('trunkColor', e.target.value)}
                  className="h-9 w-full cursor-pointer rounded border border-zinc-300 bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-700"
                />
              </label>

              <label className="space-y-1 text-xs">
                <span className="block font-medium text-zinc-700 dark:text-zinc-300">
                  Цвет листвы
                </span>
                <input
                  type="color"
                  value={activeTree.leafColor}
                  onChange={(e) => changeField('leafColor', e.target.value)}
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
            config={activeTree}
            size={420}
            showGrid={preferences.showGrid}
            pixelArt={preferences.pixelArt}
            precomputedSequence={precomputedSequence}
          />
          <p className="mt-3 font-mono text-xs text-zinc-500">
            Длина L-строки: {precomputedSequence.length.toLocaleString()} символов · Биом: {activeTree.biome}
          </p>
        </div>
      </div>

      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        config={activeTree}
        pixelArt={preferences.pixelArt}
      />
    </div>
  );
}
