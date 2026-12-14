const icons = {
  success: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 2.5 2.5L16.5 9" />
    </svg>
  ),
  error: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" />
      <path d="m9 9 6 6m0-6-6 6" />
    </svg>
  ),
  warning: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M10.3 4.7 2.8 18a1.7 1.7 0 0 0 1.5 2.5h15.4a1.7 1.7 0 0 0 1.5-2.5L13.7 4.7a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4m0 3h.01" />
    </svg>
  ),
  info: (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5m0-8h.01" />
    </svg>
  ),
}

const stylesByType = {
  success: {
    banner: 'border-green-300 bg-green-50 dark:border-green-900/60 dark:bg-green-950/30',
    icon: 'text-green-700 dark:text-green-300',
  },
  error: {
    banner: 'border-red-300 bg-red-50 dark:border-red-900/60 dark:bg-red-950/30',
    icon: 'text-red-700 dark:text-red-300',
  },
  warning: {
    banner: 'border-amber-300 bg-amber-50 dark:border-amber-900/60 dark:bg-amber-950/30',
    icon: 'text-amber-700 dark:text-amber-300',
  },
  info: {
    banner: 'border-[var(--accent-border)] bg-[var(--accent-bg)]',
    icon: 'text-[var(--accent)]',
  },
}

export function StatusBanner({ type = 'info', message = '', onClose }) {
  const bannerType = icons[type] ? type : 'info'
  const role = bannerType === 'error' || bannerType === 'warning' ? 'alert' : 'status'
  const typeStyles = stylesByType[bannerType]

  return (
    <div
      className={`status-banner flex w-full items-start gap-3 rounded-[10px] border px-4 py-3.5 text-left text-[var(--text-h)] max-[480px]:gap-[9px] max-[480px]:p-3 ${typeStyles.banner}`}
      role={role}
      aria-atomic="true"
    >
      <span className={`status-banner__icon inline-flex shrink-0 ${typeStyles.icon}`}>
        {icons[bannerType] && (
          <svg
            className="size-5 fill-none stroke-current stroke-[1.8] stroke-linecap-round stroke-linejoin-round"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            {icons[bannerType].props.children}
          </svg>
        )}
      </span>
      <p className="status-banner__message m-0 min-w-0 flex-1 break-words">
        {message}
      </p>
      {onClose && (
        <button
          className="status-banner__close -mt-[5px] -mr-[7px] -mb-[5px] grid size-[30px] shrink-0 place-items-center rounded-md border-0 bg-transparent p-0 text-[var(--text)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          type="button"
          aria-label="Close message"
          onClick={onClose}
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
