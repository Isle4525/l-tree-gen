import { Link, NavLink } from 'react-router-dom'
import './Header.css'

const navLinkClassName = ({ isActive }) =>
  isActive ? 'site-header__link is-active' : 'site-header__link'

function Header() {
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
    </header>
  )
}

export default Header
