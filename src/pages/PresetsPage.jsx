import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchPresets } from '../api/presetsApi';
import { FilterBar } from '../components/filter/FilterBar';
import { PresetCard } from '../components/list/PresetCard';
import { SearchInput } from '../components/common/SearchInput';
import { useApp } from '../context/AppContext';
import { useDebounce } from '../hooks/useDebounce';

const DEFAULT_SORT = 'createdAt-desc';

function getSortValue(preset, sortBy) {
  if (sortBy.startsWith('createdAt')) {
    const value = Date.parse(preset.createdAt || '');
    return Number.isNaN(value) ? 0 : value;
  }

  if (sortBy === 'likes-desc') {
    return Number(preset.likes) || 0;
  }

  return String(preset.name || '');
}

export function PresetsPage() {
  const navigate = useNavigate();
  const { toggleSaved, isSaved } = useApp();
  const [presets, setPresets] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedBiome, setSelectedBiome] = useState('all');
  const [sortBy, setSortBy] = useState(DEFAULT_SORT);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const debouncedSearch = useDebounce(search, 250);

  useEffect(() => {
    const controller = new AbortController();

    fetchPresets(controller.signal)
      .then((data) => {
        setPresets(data);
        setError('');
      })
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') {
          setError('Could not load presets. Please try again later.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  const visiblePresets = useMemo(() => {
    const normalizedSearch = debouncedSearch.trim().toLocaleLowerCase();

    const filteredPresets = presets.filter((preset) => {
      const matchesBiome = selectedBiome === 'all' || preset.biome === selectedBiome;
      const searchableValues = [preset.name, preset.axiom, preset.seed, preset.id];
      const matchesSearch =
        normalizedSearch === '' ||
        searchableValues.some((value) =>
          String(value ?? '').toLocaleLowerCase().includes(normalizedSearch),
        );

      return matchesBiome && matchesSearch;
    });

    return filteredPresets.slice().sort((first, second) => {
      const firstValue = getSortValue(first, sortBy);
      const secondValue = getSortValue(second, sortBy);

      if (typeof firstValue === 'string' && typeof secondValue === 'string') {
        const nameOrder = firstValue.localeCompare(secondValue, undefined, {
          sensitivity: 'base',
          numeric: true,
        });
        return sortBy === 'name-desc' ? -nameOrder : nameOrder;
      }

      return sortBy === 'createdAt-asc'
        ? firstValue - secondValue
        : secondValue - firstValue;
    });
  }, [debouncedSearch, presets, selectedBiome, sortBy]);

  return (
    <section className="mx-auto w-full max-w-6xl space-y-6" aria-labelledby="presets-title">
      <header className="space-y-2 text-left">
        <h1 id="presets-title" className="text-3xl font-bold tracking-tight sm:text-4xl">
          Preset catalog
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Search, filter, and save procedural tree presets.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(320px,1.2fr)]">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Search presets by name, axiom, or seed..."
        />
        <FilterBar
          selectedBiome={selectedBiome}
          onBiomeChange={setSelectedBiome}
          sortBy={sortBy}
          onSortChange={setSortBy}
          presets={presets}
        />
      </div>

      {error && (
        <p className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300" role="alert">
          {error}
        </p>
      )}

      {isLoading ? (
        <p className="py-10 text-center text-sm text-zinc-500" role="status">
          Loading presets...
        </p>
      ) : error ? null : visiblePresets.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePresets.map((preset) => (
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
          No presets match your search and filters.
        </p>
      )}
    </section>
  );
}
