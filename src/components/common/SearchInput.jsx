import './SearchInput.css';

export function SearchInput({
  value = '',
  onChange,
  placeholder = 'Search presets...',
}) {
  return (
    <div className="search-input">
      <svg
        className="search-input__icon"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 5 5" />
      </svg>

      <input
        className="search-input__field"
        type="search"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        aria-label="Search presets by name, axiom, or seed"
      />

      {value && (
        <button
          className="search-input__clear"
          type="button"
          aria-label="Clear search"
          onClick={() => onChange?.('')}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      )}
    </div>
  );
}
