import React from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const navItems = [
  { label: 'Dashboard', path: '/' },
  { label: 'Analytics', path: '/analytics' },
  { label: 'Patients', path: '/patients' },
];

export function Layout() {
  const { user, logout } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link className="brand" to="/">
          HealthFlow
        </Link>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink key={item.path} className={({ isActive }) => (isActive ? 'active' : '')} to={item.path}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="muted">Welcome back</p>
            <h1>{user?.name}</h1>
          </div>
          <button className="button secondary" onClick={handleLogout} type="button">
            Logout
          </button>
        </header>

        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
