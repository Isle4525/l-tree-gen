import { Outlet } from 'react-router-dom'
import Header from './Header'
import './Layout.css'

export function Layout() {
  return (
    <div className="site-layout">
      <Header />
      <main className="site-layout__main" id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  )
}
