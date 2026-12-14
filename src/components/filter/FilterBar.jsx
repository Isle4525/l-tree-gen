import './FilterBar.css'

export function FilterBar({
  selectedBiome,
  onBiomeChange,
  sortBy,
  onSortChange,
  presets = [],
}) {
  const biomes = [...new Set(presets.map((preset) => preset.biome).filter(Boolean))]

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
          value={selectedBiome}
          onChange={(event) => onBiomeChange?.(event.target.value)}
        >
          <option value="">All biomes</option>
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
          <option value="createdAt-desc">Newest first</option>
          <option value="createdAt-asc">Oldest first</option>
          <option value="likes-desc">Most popular</option>
          <option value="name-asc">Name A-Z</option>
          <option value="name-desc">Name Z-A</option>
        </select>
      </div>
    </div>
  )
}
