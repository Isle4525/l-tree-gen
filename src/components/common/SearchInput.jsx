export function SearchInput({
  value = '',
  onChange,
  placeholder = 'Search presets...',
}) {
  return (
    <div className="search-input flex min-h-[46px] w-full min-w-0 items-center gap-2.5 rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-3 text-[var(--text)] transition-[border-color,box-shadow] focus-within:border-[var(--accent)] focus-within:shadow-[0_0_0_3px_var(--accent-bg)] max-[480px]:min-h-11 max-[480px]:px-2.5">
      <svg
        className="search-input__icon size-[19px] shrink-0 fill-none stroke-current stroke-[1.8] stroke-linecap-round opacity-75"
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 5 5" />
      </svg>
      <input
        className="search-input__field min-w-0 flex-1 border-0 bg-transparent py-2.5 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] placeholder:opacity-75 max-[480px]:text-base [&::-webkit-search-cancel-button]:hidden"
        type="search"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        aria-label="Search presets by name, axiom, or seed"
      />
      {value && (
        <button
          className="search-input__clear grid size-[30px] shrink-0 place-items-center rounded-md border-0 bg-transparent p-0 text-[var(--text)] hover:bg-[var(--accent-bg)] hover:text-[var(--text-h)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          type="button"
          aria-label="Clear search"
          onClick={() => onChange?.('')}
        >
          <svg
            className="size-4 fill-none stroke-current stroke-[1.8] stroke-linecap-round"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      )}
    </div>
  )
}
