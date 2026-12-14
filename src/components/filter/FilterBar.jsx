const SORT_OPTIONS = [
  { value: 'createdAt-desc', label: 'Newest first' },
  { value: 'createdAt-asc', label: 'Oldest first' },
  { value: 'likes-desc', label: 'Most popular' },
  { value: 'name-asc', label: 'Name A-Z' },
  { value: 'name-desc', label: 'Name Z-A' },
]

export function FilterBar({
  selectedBiome,
  onBiomeChange,
  sortBy,
  onSortChange,
  presets = [],
}) {
  const biomes = [...new Set(presets.map((preset) => preset.biome).filter(Boolean))]
    .sort((first, second) => first.localeCompare(second))

  return (
    <div className="filter-bar flex w-full flex-wrap items-end gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-[var(--text)] max-[520px]:flex-col max-[520px]:items-stretch max-[520px]:gap-3 max-[520px]:p-3.5">
      <div className="filter-bar__field flex min-w-0 flex-[1_1_220px] flex-col gap-1.5 max-[520px]:w-full max-[520px]:basis-auto">
        <label className="filter-bar__label text-[13px] font-semibold" htmlFor="preset-biome-filter">
          Biome
        </label>
        <select
          className="filter-bar__select min-h-[42px] w-full cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--bg)] py-2 pr-9 pl-3 text-sm text-[var(--text-h)] focus-visible:border-[var(--accent)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-border)]"
          id="preset-biome-filter"
          aria-label="Filter presets by biome"
          value={selectedBiome || 'all'}
          onChange={(event) => onBiomeChange?.(event.target.value)}
        >
          <option value="all">All biomes</option>
          {biomes.map((biome) => (
            <option key={biome} value={biome}>
              {biome}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-bar__field flex min-w-0 flex-[1_1_220px] flex-col gap-1.5 max-[520px]:w-full max-[520px]:basis-auto">
        <label className="filter-bar__label text-[13px] font-semibold" htmlFor="preset-sort-order">
          Sort by
        </label>
        <select
          className="filter-bar__select min-h-[42px] w-full cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--bg)] py-2 pr-9 pl-3 text-sm text-[var(--text-h)] focus-visible:border-[var(--accent)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-border)]"
          id="preset-sort-order"
          aria-label="Sort presets"
          value={sortBy}
          onChange={(event) => onSortChange?.(event.target.value)}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
