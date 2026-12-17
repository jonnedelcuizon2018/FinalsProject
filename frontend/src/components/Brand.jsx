import { Link } from 'react-router-dom'

export function BrandMark({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6.5 33V14.4L20 6l13.5 8.4V33"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 33V19.8l7-4.3 7 4.3V33"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.1 33v-5.3a2.9 2.9 0 0 1 5.8 0V33"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Brand({ className = '', theme = 'dark', linked = false }) {
  const content = (
    <>
      <span className="brand__mark">
        <BrandMark />
      </span>
      <span className="brand__type">
        <span className="brand__name">northgate</span>
        <span className="brand__tagline">account access</span>
      </span>
    </>
  )

  const classes = `brand brand--${theme} ${className}`.trim()

  if (linked) {
    return (
      <Link className={classes} to="/dashboard" aria-label="Northgate dashboard">
        {content}
      </Link>
    )
  }

  return <div className={classes}>{content}</div>
}
