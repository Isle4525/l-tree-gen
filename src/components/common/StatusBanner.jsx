import './StatusBanner.css'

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

export function StatusBanner({ type = 'info', message = '', onClose }) {
  const bannerType = icons[type] ? type : 'info'
  const role = bannerType === 'error' || bannerType === 'warning' ? 'alert' : 'status'

  return (
    <div
      className={`status-banner status-banner--${bannerType}`}
      role={role}
      aria-atomic="true"
    >
      <span className="status-banner__icon">{icons[bannerType]}</span>
      <p className="status-banner__message">{message}</p>
      {onClose && (
        <button
          className="status-banner__close"
          type="button"
          aria-label="Close message"
          onClick={onClose}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      )}
    </div>
  )
}
