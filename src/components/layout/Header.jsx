import './Header.css'

function Header() {
  return (
    <header className="site-header">
      <a className="site-header__brand" href="#top" aria-label="Sylva — на главную">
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
      </a>

      <nav className="site-header__nav" aria-label="Основная навигация">
        <a className="site-header__link" href="#generator">Генератор</a>
        <a className="site-header__link" href="#presets">Пресеты</a>
        <a className="site-header__link" href="#about">О проекте</a>
      </nav>
    </header>
  )
}

export default Header
