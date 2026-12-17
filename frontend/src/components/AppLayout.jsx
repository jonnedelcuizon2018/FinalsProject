import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import Brand from './Brand'
import {
  FingerprintIcon,
  LayoutIcon,
  LogOutIcon,
  ShieldCheckIcon,
} from './Icons'
import { useAuth } from '../context/AuthContext'
import { getInitials } from '../lib/format'

const navigation = [
  {
    to: '/dashboard',
    label: 'Account overview',
    shortLabel: 'Account',
    icon: LayoutIcon,
  },
  {
    to: '/security',
    label: 'Security',
    shortLabel: 'Security',
    icon: FingerprintIcon,
  },
]

const pageTitles = {
  '/dashboard': 'Account overview',
  '/security': 'Security',
}

export default function AppLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [signingOut, setSigningOut] = useState(false)

  const initials = getInitials(user?.name)
  const pageTitle = pageTitles[location.pathname] ?? 'Account'

  async function handleLogout() {
    if (signingOut) return

    setSigningOut(true)
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Brand theme="light" className="sidebar__brand" linked />

        <nav className="sidebar__nav" aria-label="Account navigation">
          <span className="sidebar__label">Workspace</span>
          {navigation.map(({ to, label, shortLabel, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'nav-link--active' : ''}`.trim()
              }
            >
              <span className="nav-link__icon">
                <Icon size={19} />
              </span>
              <span className="nav-link__text">{label}</span>
              <span className="nav-link__short">{shortLabel}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__footer">
          <div className="sidebar-status">
            <span className="sidebar-status__dot" aria-hidden="true" />
            Laravel API connected
          </div>

          <div className="sidebar-user">
            <span className="avatar avatar--small">{initials}</span>
            <span className="sidebar-user__meta">
              <strong>{user?.name}</strong>
              <small>{user?.email}</small>
            </span>
          </div>

          <button
            className="sidebar-logout"
            type="button"
            onClick={handleLogout}
            disabled={signingOut}
          >
            {signingOut ? (
              <span className="mini-spinner" aria-hidden="true" />
            ) : (
              <LogOutIcon size={18} />
            )}
            <span>{signingOut ? 'Signing out…' : 'Sign out'}</span>
          </button>
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <div className="topbar__trail">
            <span className="topbar__workspace">Workspace</span>
            <span className="topbar__slash">/</span>
            <span className="topbar__page">{pageTitle}</span>
          </div>

          <div className="topbar__actions">
            <span className="protected-pill">
              <ShieldCheckIcon size={15} />
              Protected area
            </span>
            <span className="topbar-user">
              <span className="avatar avatar--small">{initials}</span>
              <span className="topbar-user__text">
                <strong>{user?.name}</strong>
                <small>{user?.email}</small>
              </span>
            </span>
          </div>
        </header>

        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
