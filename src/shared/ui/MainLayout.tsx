import { NavLink, Outlet } from 'react-router';

export function MainLayout() {
  return (
    <div className="layout">
      <header className="layout__header">
        <div className="layout__brand">
          <NavLink to="/" className="layout__logo">
            Travel Planner
          </NavLink>
          <span className="layout__subtitle">Маршрути, погода та план поїздок</span>
        </div>

        <nav className="layout__nav" aria-label="Головна навігація">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? 'layout__link layout__link--active' : 'layout__link'
            }
          >
            Напрямки
          </NavLink>
          <NavLink
            to="/saved"
            className={({ isActive }) =>
              isActive ? 'layout__link layout__link--active' : 'layout__link'
            }
          >
            Збережені
          </NavLink>
          <NavLink
            to="/trip-plan"
            className={({ isActive }) =>
              isActive ? 'layout__link layout__link--active' : 'layout__link'
            }
          >
            Мій маршрут
          </NavLink>
        </nav>
      </header>

      <main className="layout__content">
        <Outlet />
      </main>
    </div>
  );
}
