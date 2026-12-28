import { NavLink, Outlet } from 'react-router'
import './Layout.css'

const NAV_ITEMS = [
  { to: '/', label: 'Обзор', end: true },
  { to: '/sort', label: '1. Сортировка' },
  { to: '/filter', label: '2. Фильтрация' },
  { to: '/form', label: '3. Многошаговая форма' },
  { to: '/modal', label: '4. Модальное окно' },
  { to: '/table', label: '5. Таблица' },
]

export function Layout() {
  return (
    <div className="layout">
      <aside className="layout__sidebar">
        <div className="layout__brand">
          <span className="layout__brand-title">React</span>
        </div>

        <nav className="layout__nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive ? 'layout__link layout__link--active' : 'layout__link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="layout__main">
        <Outlet />
      </main>
    </div>
  )
}
