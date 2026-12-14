import { Outlet } from 'react-router-dom'
import Header from './Header'
import './Layout.css'

export function Layout() {
  return (
    <div className="site-layout">
      <a className="site-layout__skip-link" href="#main-content">
        Перейти к содержимому
      </a>
      <Header />
      <main className="site-layout__main" id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  )
}
