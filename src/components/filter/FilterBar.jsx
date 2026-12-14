import './FilterBar.css';

const SORT_OPTIONS = [
  { value: 'createdAt-desc', label: 'Newest first' },
  { value: 'createdAt-asc', label: 'Oldest first' },
  { value: 'likes-desc', label: 'Most popular' },
  { value: 'name-asc', label: 'Name A-Z' },
  { value: 'name-desc', label: 'Name Z-A' },
];

export function FilterBar({
  selectedBiome,
  onBiomeChange,
  sortBy,
  onSortChange,
  presets = [],
}) {
  const biomes = [...new Set(presets.map((preset) => preset.biome).filter(Boolean))]
    .sort((first, second) => first.localeCompare(second));

  return (
    <div className="filter-bar">
      <div className="filter-bar__field">
        <label className="filter-bar__label" htmlFor="preset-biome-filter">
          Biome
        </label>
        <select
          className="filter-bar__select"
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

      <div className="filter-bar__field">
        <label className="filter-bar__label" htmlFor="preset-sort-order">
          Sort by
        </label>
        <select
          className="filter-bar__select"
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
  );
}
