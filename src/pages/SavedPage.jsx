import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { fetchPresets } from '../api/presetsApi';
import { PresetCard } from '../components/list/PresetCard';
import { useApp } from '../context/AppContext';

export function SavedPage() {
  const navigate = useNavigate();
  const { savedIds, toggleSaved, isSaved } = useApp();
  const [presets, setPresets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    fetchPresets(controller.signal)
      .then(setPresets)
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') {
          setError('Could not load saved presets. Please try again later.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const savedPresets = presets.filter((preset) =>
    savedIds.includes(String(preset.id)),
  );

  return (
    <section className="mx-auto w-full max-w-6xl space-y-6" aria-labelledby="saved-title">
      <header className="flex flex-wrap items-end justify-between gap-4 text-left">
        <div className="space-y-2">
          <h1 id="saved-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
            Saved presets
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Your favorites are saved in this browser.
          </p>
        </div>
        <Link
          to="/presets"
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-zinc-700 dark:hover:bg-zinc-800"
        >
          Browse catalog
        </Link>
      </header>

      {error && (
        <p className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300" role="alert">
          {error}
        </p>
      )}

      {isLoading ? (
        <p className="py-10 text-center text-sm text-zinc-500" role="status">
          Loading saved presets...
        </p>
      ) : error ? null : savedPresets.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {savedPresets.map((preset) => (
            <PresetCard
              key={preset.id}
              preset={preset}
              isFavorite={isSaved(preset.id)}
              onToggleFavorite={toggleSaved}
              onOpen={(selectedPreset) =>
                navigate(`/tree/${encodeURIComponent(selectedPreset.id)}`)
              }
            />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-zinc-300 px-4 py-12 text-center text-sm text-zinc-600 dark:border-zinc-700 dark:text-zinc-400" role="status">
          You have no saved presets yet. Add favorites from the catalog.
        </p>
      )}
    </section>
  );
}
