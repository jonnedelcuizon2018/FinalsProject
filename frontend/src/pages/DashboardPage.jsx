import { Link } from 'react-router-dom'
import {
  ArrowRightIcon,
  CheckCircleIcon,
  DatabaseIcon,
  FingerprintIcon,
  ShieldCheckIcon,
  SparkIcon,
  UserIcon,
} from '../components/Icons'
import { useAuth } from '../context/AuthContext'
import {
  formatAccountId,
  formatLongDate,
  formatRelativeTime,
  getGreeting,
  getInitials,
} from '../lib/format'

export default function DashboardPage() {
  const { user, session } = useAuth()
  const firstName = user?.name?.split(' ')[0] || 'there'
  const initials = getInitials(user?.name)
  const joined = formatLongDate(user?.created_at)
  const signedInAt = formatRelativeTime(session?.last_used_at)

  return (
    <div className="page-stack">
      <section className="welcome-panel">
        <div className="welcome-panel__glow" aria-hidden="true" />
        <div className="welcome-panel__grid" aria-hidden="true" />

        <div className="welcome-panel__content">
          <span className="eyebrow eyebrow--light">Account overview</span>
          <h1>
            Good {getGreeting()}, <em>{firstName}.</em>
          </h1>
          <p>
            You are signed in and your protected space is ready. Your account
            details and active session are shown below.
          </p>
          <span className="verified-pill">
            <CheckCircleIcon size={16} />
            Identity verified
          </span>
        </div>

        <div className="welcome-orbit" aria-hidden="true">
          <span className="welcome-orbit__ring welcome-orbit__ring--outer" />
          <span className="welcome-orbit__ring welcome-orbit__ring--inner" />
          <span className="welcome-orbit__avatar">{initials}</span>
          <span className="orbit-chip orbit-chip--top">
            <ShieldCheckIcon size={14} />
            Sanctum
          </span>
          <span className="orbit-chip orbit-chip--bottom">
            <span className="orbit-chip__dot" />
            Session active
          </span>
        </div>
      </section>

      <div className="section-heading">
        <div>
          <span className="eyebrow">Your space</span>
          <h2>Account at a glance</h2>
        </div>
        <Link className="text-link" to="/security">
          Review security
          <ArrowRightIcon size={16} />
        </Link>
      </div>

      <div className="dashboard-grid">
        <section className="card account-card">
          <header className="card-heading">
            <span className="card-heading__icon">
              <UserIcon size={20} />
            </span>
            <div>
              <h2>Account details</h2>
              <p>The information attached to your Northgate account.</p>
            </div>
          </header>

          <div className="detail-list">
            <div className="detail-row">
              <span className="detail-row__label">Full name</span>
              <strong className="detail-row__value">{user?.name}</strong>
            </div>
            <div className="detail-row">
              <span className="detail-row__label">Email address</span>
              <strong className="detail-row__value detail-row__value--email">
                {user?.email}
              </strong>
            </div>
            <div className="detail-row">
              <span className="detail-row__label">Account ID</span>
              <code className="account-code">{formatAccountId(user?.id)}</code>
            </div>
            <div className="detail-row">
              <span className="detail-row__label">Member since</span>
              <strong className="detail-row__value">{joined}</strong>
            </div>
          </div>

          <footer className="card-footer">
            <span className="status-pill status-pill--success">
              <CheckCircleIcon size={14} />
              Account active
            </span>
            <span className="card-footer__hint">Only visible to you</span>
          </footer>
        </section>

        <section className="session-card">
          <div className="session-card__top">
            <span className="session-card__icon">
              <FingerprintIcon size={23} />
            </span>
            <span className="live-pill">
              <span className="live-pill__dot" />
              Live session
            </span>
          </div>

          <div className="session-card__body">
            <span className="eyebrow eyebrow--light">Current session</span>
            <h2>Securely signed in.</h2>
            <p>
              This browser holds a personal access token issued by Laravel
              Sanctum. Every protected request is checked before data is returned.
            </p>

            <div className="session-stats">
              <div>
                <span>Last active</span>
                <strong>{signedInAt}</strong>
              </div>
              <div>
                <span>Token</span>
                <strong>{session?.name ?? 'web-app'}</strong>
              </div>
            </div>
          </div>

          <Link to="/security" className="session-card__link">
            View session details
            <ArrowRightIcon size={17} />
          </Link>
        </section>
      </div>

      <section className="integration-card">
        <span className="integration-card__icon">
          <DatabaseIcon size={23} />
        </span>
        <div className="integration-card__copy">
          <span className="eyebrow">Backend connection</span>
          <h2>Laravel API is responding</h2>
          <p>
            This page loaded account data from your protected profile endpoint.
            Frontend and backend are connected successfully.
          </p>
        </div>
        <div className="endpoint-badge">
          <span className="endpoint-badge__method">GET</span>
          <span className="endpoint-badge__path">/api/user</span>
          <span className="endpoint-badge__status">
            <SparkIcon size={13} />
            live
          </span>
        </div>
      </section>
    </div>
  )
}
