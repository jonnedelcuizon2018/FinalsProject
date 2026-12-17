import Brand from './Brand'
import { CheckIcon, LockIcon, ShieldCheckIcon } from './Icons'

const notes = [
  'Credentials checked by Laravel',
  'Passwords stored as secure hashes',
  'Session revoked when you sign out',
]

export default function AuthLayout({ children }) {
  return (
    <div className="auth-page">
      <aside className="auth-aside">
        <div className="auth-aside__glow" aria-hidden="true" />
        <div className="auth-aside__grid" aria-hidden="true" />

        <Brand theme="light" className="auth-aside__brand" />

        <div className="showcase-copy">
          <span className="eyebrow eyebrow--light">Northgate account access</span>
          <h1>
            Your account,
            <br />
            behind a <em>stronger gate.</em>
          </h1>
          <p>
            Create your account, sign in securely, and keep your details in one
            protected place.
          </p>
        </div>

        <div className="access-preview" aria-hidden="true">
          <div className="access-preview__top">
            <span className="route-pill">
              <span className="route-pill__dot" />
              /dashboard
            </span>
            <span className="access-preview__lock">
              <LockIcon size={17} />
            </span>
          </div>

          <div className="access-preview__body">
            <span className="access-preview__label">Protected route</span>
            <strong className="access-preview__title">Access granted.</strong>

            <div className="access-user">
              <span className="access-user__avatar">AM</span>
              <span className="access-user__meta">
                <strong>Alex Morgan</strong>
                <small>demo@northgate.test</small>
              </span>
              <span className="access-user__check">
                <CheckIcon size={15} />
              </span>
            </div>
          </div>

          <div className="access-preview__foot">
            <ShieldCheckIcon size={16} />
            Identity verified by Laravel Sanctum
          </div>
        </div>

        <div className="showcase-notes">
          {notes.map((note) => (
            <span className="showcase-note" key={note}>
              <CheckIcon size={14} />
              {note}
            </span>
          ))}
        </div>
      </aside>

      <main className="auth-main">
        <header className="auth-main__header">
          <Brand className="auth-main__brand" />
          <span className="stack-pill">
            Laravel API <span>+</span> React
          </span>
        </header>

        <div className="auth-main__content">{children}</div>

        <footer className="auth-main__footer">
          <span>Secure account access</span>
          <span className="footer-dot" />
          <span>Northgate</span>
        </footer>
      </main>
    </div>
  )
}
