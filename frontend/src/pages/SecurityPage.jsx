import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CheckIcon,
  ClockIcon,
  FingerprintIcon,
  LockIcon,
  LogOutIcon,
  ShieldCheckIcon,
} from '../components/Icons'
import { useAuth } from '../context/AuthContext'
import {
  formatAccountId,
  formatDateTime,
  formatRelativeTime,
} from '../lib/format'

const protections = [
  {
    title: 'Credentials verified server-side',
    body: 'Laravel checks the email and password before issuing an access token.',
  },
  {
    title: 'Protected account endpoints',
    body: 'Profile and logout routes require a valid Bearer token.',
  },
  {
    title: 'Safe password storage',
    body: 'Passwords are hashed with Laravel’s hashing driver, never stored as plain text.',
  },
  {
    title: 'Server-side token revocation',
    body: 'Signing out deletes this session’s token from the database.',
  },
]

export default function SecurityPage() {
  const { user, session, logout } = useAuth()
  const navigate = useNavigate()
  const [signingOut, setSigningOut] = useState(false)

  async function handleLogout() {
    if (signingOut) return

    setSigningOut(true)
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="page-stack">
      <header className="page-heading">
        <span className="eyebrow">Security &amp; session</span>
        <h1>
          Your session, <em>under control.</em>
        </h1>
        <p>
          Review how this browser is authenticated and sign out when you are
          finished.
        </p>
      </header>

      <section className="security-hero">
        <div className="security-hero__glow" aria-hidden="true" />
        <div className="security-hero__content">
          <span className="eyebrow eyebrow--light">Current session</span>
          <h2>This browser is signed in.</h2>
          <p>
            Northgate uses a personal access token from Laravel Sanctum. Your
            token stays on this device and is checked by the API on every
            protected request.
          </p>

          <div className="security-hero__actions">
            <button
              className="button button--light"
              type="button"
              onClick={handleLogout}
              disabled={signingOut}
            >
              <span>{signingOut ? 'Signing out…' : 'Sign out of this session'}</span>
              {signingOut ? (
                <span className="button__spinner button__spinner--dark" aria-hidden="true" />
              ) : (
                <LogOutIcon size={18} />
              )}
            </button>
            <span className="security-hero__note">
              <LockIcon size={14} />
              Token revoked immediately
            </span>
          </div>
        </div>

        <div className="security-hero__art" aria-hidden="true">
          <span className="shield-ring shield-ring--outer" />
          <span className="shield-ring shield-ring--middle" />
          <span className="shield-ring shield-ring--inner" />
          <span className="shield-core">
            <ShieldCheckIcon size={46} />
          </span>
        </div>
      </section>

      <div className="security-grid">
        <section className="card">
          <header className="card-heading">
            <span className="card-heading__icon">
              <ClockIcon size={20} />
            </span>
            <div>
              <h2>Session details</h2>
              <p>The details attached to this sign-in.</p>
            </div>
          </header>

          <div className="detail-list">
            <div className="detail-row">
              <span className="detail-row__label">Authenticated as</span>
              <strong className="detail-row__value detail-row__value--email">
                {user?.email}
              </strong>
            </div>
            <div className="detail-row">
              <span className="detail-row__label">Account ID</span>
              <code className="account-code">{formatAccountId(user?.id)}</code>
            </div>
            <div className="detail-row">
              <span className="detail-row__label">Token name</span>
              <code className="account-code">{session?.name ?? 'web-app'}</code>
            </div>
            <div className="detail-row">
              <span className="detail-row__label">Signed in</span>
              <strong className="detail-row__value">
                {formatDateTime(session?.created_at)}
              </strong>
            </div>
            <div className="detail-row">
              <span className="detail-row__label">Last activity</span>
              <strong className="detail-row__value">
                {formatRelativeTime(session?.last_used_at)}
              </strong>
            </div>
            <div className="detail-row">
              <span className="detail-row__label">Expires</span>
              <strong className="detail-row__value">When you sign out</strong>
            </div>
          </div>
        </section>

        <section className="card protection-card">
          <header className="card-heading">
            <span className="card-heading__icon card-heading__icon--lime">
              <ShieldCheckIcon size={20} />
            </span>
            <div>
              <h2>Protection layers</h2>
              <p>What keeps this account secured.</p>
            </div>
          </header>

          <ul className="protection-list">
            {protections.map(({ title, body }) => (
              <li className="protection-item" key={title}>
                <span className="protection-item__check">
                  <CheckIcon size={14} />
                </span>
                <div>
                  <strong>{title}</strong>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="security-tip">
        <span className="security-tip__icon">
          <FingerprintIcon size={22} />
        </span>
        <div>
          <strong>Protected by design</strong>
          <p>
            The API validates this session’s token before returning your account
            information. After sign-out, the same token can no longer be used.
          </p>
        </div>
      </div>
    </div>
  )
}
