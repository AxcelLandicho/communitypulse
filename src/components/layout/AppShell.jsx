import { useMemo, useState } from 'react'
import { NavLink, Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAppState, useCurrentUser, useToast, useT } from '../../context/AppState.jsx'
import { buildNotifications } from '../../utils/notifications.js'
import { formatDate, initials } from '../../utils/format.js'
import { IconBell, IconMenu, PulseMark, Wordmark } from './icons.jsx'
import OnboardingTour from './OnboardingTour.jsx'

function sectionFor(pathname) {
  if (pathname.startsWith('/learn') || pathname.startsWith('/glossary')) return 'learn'
  if (pathname.startsWith('/track')) return 'track'
  if (pathname.startsWith('/propose')) return 'propose'
  if (pathname.startsWith('/exchange')) return 'exchange'
  if (pathname.startsWith('/admin')) return 'admin'
  return 'home'
}

export default function AppShell() {
  const [open, setOpen] = useState(false)
  const [bellOpen, setBellOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { state, dispatch } = useAppState()
  const t = useT()
  const user = useCurrentUser()
  const toast = useToast()

  const notifs = useMemo(() => buildNotifications(state, user), [state, user])
  const seen = state.progress[user.id]?.seenNotifs ?? []
  const unread = notifs.filter((n) => !seen.includes(n.id)).length

  function toggleBell() {
    const next = !bellOpen
    setBellOpen(next)
    if (next) dispatch({ type: 'mark-notifs-seen', ids: notifs.map((n) => n.id) })
  }

  const isAdmin = user?.role === 'admin'
  const navItems = [
    { to: '/dashboard', label: t('nav.dashboard') },
    { to: '/learn', label: isAdmin ? t('nav.curriculum') : t('nav.learn') },
    { to: '/track', label: t('nav.track') },
    { to: '/propose', label: t('nav.propose') },
    { to: '/exchange', label: t('nav.exchange') },
    { to: '/glossary', label: t('nav.glossary') },
    ...(isAdmin ? [{ to: '/admin', label: t('nav.admin') }] : []),
  ]

  return (
    <div className={`theme-${sectionFor(location.pathname)}`}>
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/dashboard" className="topbar-brand" onClick={() => setOpen(false)}>
            <PulseMark size={32} />
            <div>
              <div className="topbar-brand-name"><Wordmark /></div>
              <div className="topbar-brand-tag">Civic Transparency Portal</div>
            </div>
          </Link>

          <button className="nav-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
            <IconMenu />
          </button>

          <nav className={`topbar-nav${open ? ' open' : ''}`}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}

            <div className="bell-wrap">
              <button
                className="bell-btn"
                aria-label={unread ? `Notifications — ${unread} unread` : 'Notifications'}
                aria-expanded={bellOpen}
                onClick={toggleBell}
              >
                <IconBell />
                {unread > 0 && <span className="bell-badge">{unread > 9 ? '9+' : unread}</span>}
              </button>

              {bellOpen && (
                <>
                  <div className="bell-scrim" onClick={() => setBellOpen(false)} />
                  <div className="notif-panel" role="menu" aria-label="Notifications">
                    <div className="notif-head">Notifications</div>
                    {notifs.length === 0 ? (
                      <div className="notif-empty">
                        Nothing yet — updates on your reports, backed proposals, and posts land
                        here.
                      </div>
                    ) : (
                      notifs.map((n) => (
                        <button
                          key={n.id}
                          className="notif-item"
                          role="menuitem"
                          onClick={() => {
                            setBellOpen(false)
                            navigate(n.to)
                          }}
                        >
                          <span className="notif-text">{n.text}</span>
                          <span className="notif-date">{formatDate(n.date)}</span>
                        </button>
                      ))
                    )}
                  </div>
                </>
              )}
            </div>

            <div className="user-chip" title={user.email}>
              <span className="user-ava" aria-hidden="true">{initials(user.name)}</span>
              <span className="user-name">
                {user.name}
                {user.role === 'admin' && <span className="user-role">admin</span>}
              </span>
              <button
                className="btn btn-sm btn-secondary"
                onClick={() => {
                  dispatch({ type: 'logout' })
                  toast('Signed out — your progress is saved.')
                }}
              >
                {t('action.signout')}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <main className="main" key={location.pathname}>
        <div className="main-inner">
          <Outlet />
        </div>
      </main>

      <footer className="footer">
        CommunityPulse — from voters to contributors. Learn · Track · Propose, with the
        Europe–Asia Exchange woven through.
      </footer>

      <OnboardingTour />
    </div>
  )
}
