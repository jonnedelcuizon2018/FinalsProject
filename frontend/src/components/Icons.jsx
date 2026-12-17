const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
}

export function MailIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} {...iconProps} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

export function LockIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} {...iconProps} {...props}>
      <rect x="4.5" y="10" width="15" height="10" rx="2.5" />
      <path d="M8 10V7.5a4 4 0 0 1 8 0V10" />
      <path d="M12 14v2" />
    </svg>
  )
}

export function UserIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} {...iconProps} {...props}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  )
}

export function EyeIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} {...iconProps} {...props}>
      <path d="M3 12s3.2-5.5 9-5.5 9 5.5 9 5.5-3.2 5.5-9 5.5S3 12 3 12Z" />
      <circle cx="12" cy="12" r="2.7" />
    </svg>
  )
}

export function EyeOffIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} {...iconProps} {...props}>
      <path d="m4 4 16 16" />
      <path d="M9.7 6.8A9.7 9.7 0 0 1 12 6.5c5.8 0 9 5.5 9 5.5a15 15 0 0 1-2.2 2.9" />
      <path d="M6.3 8.2A15.8 15.8 0 0 0 3 12s3.2 5.5 9 5.5a9.9 9.9 0 0 0 3.7-.7" />
      <path d="M10.1 10.1a2.7 2.7 0 0 0 3.8 3.8" />
    </svg>
  )
}

export function ArrowRightIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} {...iconProps} {...props}>
      <path d="M5 12h14" />
      <path d="m14 7 5 5-5 5" />
    </svg>
  )
}

export function ShieldCheckIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} {...iconProps} {...props}>
      <path d="M12 3.5 19 6v5.4c0 4.2-2.8 7.5-7 9.1-4.2-1.6-7-4.9-7-9.1V6l7-2.5Z" />
      <path d="m9 11.8 2 2 4-4.2" />
    </svg>
  )
}

export function CheckIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} {...iconProps} {...props}>
      <path d="m5 12.5 4.3 4.3L19 7" />
    </svg>
  )
}

export function CheckCircleIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} {...iconProps} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.2 12.2 2.5 2.5 5.2-5.3" />
    </svg>
  )
}

export function LayoutIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} {...iconProps} {...props}>
      <rect x="3.5" y="4" width="17" height="16" rx="2.5" />
      <path d="M3.5 9h17" />
      <path d="M9 9v11" />
    </svg>
  )
}

export function FingerprintIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} {...iconProps} {...props}>
      <path d="M8 12a4 4 0 0 1 8 0c0 3.2-.8 5.8-2 8" />
      <path d="M5.4 10.7a7 7 0 0 1 13.2.3" />
      <path d="M12 12v3c0 2-.3 3.7-.9 5" />
      <path d="M8.3 18.5c.4-1.5.7-3.1.7-4.5" />
    </svg>
  )
}

export function ClockIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} {...iconProps} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

export function LogOutIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} {...iconProps} {...props}>
      <path d="M9.5 5H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3.5" />
      <path d="M14 8l4 4-4 4" />
      <path d="M18 12H9" />
    </svg>
  )
}

export function DatabaseIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} {...iconProps} {...props}>
      <ellipse cx="12" cy="6" rx="7.5" ry="3" />
      <path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6" />
      <path d="M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6" />
    </svg>
  )
}

export function SparkIcon({ size = 18, ...props }) {
  return (
    <svg width={size} height={size} {...iconProps} {...props}>
      <path d="M12 3.5c.4 4.7 3.3 7.6 8 8-4.7.4-7.6 3.3-8 8-.4-4.7-3.3-7.6-8-8 4.7-.4 7.6-3.3 8-8Z" />
    </svg>
  )
}
