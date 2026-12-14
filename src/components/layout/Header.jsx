import { Link, NavLink } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

const navLinkClassName = ({ isActive }) =>
  `site-header__link inline-flex min-h-[34px] items-center rounded-[7px] px-[9px] py-[5px] text-sm whitespace-nowrap transition-colors hover:text-[#397a5c] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#397a5c] max-[600px]:px-2 max-[600px]:text-[13px] ${
    isActive
      ? 'is-active bg-[rgba(57,122,92,0.12)] font-bold text-[#397a5c]'
      : 'font-medium text-[var(--text)]'
  }`

function Header() {
  const { theme, toggleTheme } = useApp()

  return (
    <header className="site-header flex w-full items-center justify-between gap-4 border-b border-[var(--border)] px-7 py-[18px] text-left max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-[14px] max-[600px]:px-5 max-[600px]:py-4">
      <Link
        className="site-header__brand inline-flex shrink-0 items-center gap-[11px] text-[var(--text-h)] no-underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#397a5c]"
        to="/"
        aria-label="Sylva home"
      >
        <svg
          className="site-header__logo size-[34px] shrink-0 text-[#397a5c]"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16 27V12m0 7-7-6m7 2 7-6M16 12 12 7m4 5 4-5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 27h8M16 27H8"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
        <span className="site-header__brand-copy flex flex-col leading-[1.15]">
          <span className="site-header__name text-xl font-bold tracking-[-0.4px]">Sylva</span>
          <span className="site-header__tagline mt-1 text-[11px] tracking-[0.35px] text-[var(--text)]">
            2D Tree Generator
          </span>
        </span>
      </Link>

      <div className="site-header__actions flex min-w-0 items-center gap-2 max-[600px]:w-full">
        <nav
          className="site-header__nav flex min-w-0 flex-wrap items-center justify-end gap-x-[10px] gap-y-[6px] max-[600px]:flex-1 max-[600px]:justify-start max-[600px]:gap-[6px]"
          aria-label="Main navigation"
        >
          <NavLink className={navLinkClassName} to="/" end>
            Home
          </NavLink>
          <NavLink className={navLinkClassName} to="/presets">
            Presets
          </NavLink>
          <NavLink className={navLinkClassName} to="/saved">
            Saved
          </NavLink>
          <NavLink className={navLinkClassName} to="/create">
            Create
          </NavLink>
        </nav>
        <button
          className="site-header__theme-toggle grid size-[38px] shrink-0 place-items-center rounded-full border border-[var(--border)] bg-[var(--bg)] p-0 text-[var(--text-h)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent)] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#397a5c]"
          type="button"
          aria-label="Toggle color theme"
          aria-pressed={theme === 'dark'}
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={toggleTheme}
        >
          {theme === 'dark' ? (
            <svg className="size-[19px] fill-none stroke-current stroke-[1.8] stroke-linecap-round stroke-linejoin-round" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          ) : (
            <svg className="size-[19px] fill-none stroke-current stroke-[1.8] stroke-linecap-round stroke-linejoin-round" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  )
}

export default Header
