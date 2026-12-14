import { Link, NavLink } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import './Header.css'

const navLinkClassName = ({ isActive }) =>
  isActive ? 'site-header__link is-active' : 'site-header__link'

function Header() {
  const { theme, toggleTheme } = useApp()

  return (
    <header className="site-header">
      <Link className="site-header__brand" to="/" aria-label="Sylva home">
        <svg
          className="site-header__logo"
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
        <span className="site-header__brand-copy">
          <span className="site-header__name">Sylva</span>
          <span className="site-header__tagline">2D Tree Generator</span>
        </span>
      </Link>

      <div className="site-header__actions">
        <nav className="site-header__nav" aria-label="Main navigation">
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
          className="site-header__theme-toggle"
          type="button"
          aria-label="Toggle color theme"
          aria-pressed={theme === 'dark'}
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={toggleTheme}
        >
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  )
}

export default Header
