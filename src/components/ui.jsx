import { useState } from 'react'

export function Icon({ name, className = '' }) {
  return (
    <span className={`material-symbols-outlined ${className}`} aria-hidden="true">
      {name}
    </span>
  )
}

// Background/inline photo. If the file is missing it hides itself,
// leaving the parent's navy background visible.
export function Photo({ src, alt, className = '', loading = 'lazy' }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return <img src={src} alt={alt} className={className} loading={loading} onError={() => setFailed(true)} />
}

export function Logo({ size = 28, bg = '#0F1C2E' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect width="28" height="28" rx="6" fill={bg} />
      <circle cx="8" cy="18" r="2.5" fill="#FF5A1F" />
      <path d="M10.5 18H16C18.2091 18 20 16.2091 20 14V10" stroke="#FF5A1F" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20" cy="10" r="2.5" fill="#FFFFFF" />
    </svg>
  )
}

export function ArrowLink({ href, children }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-xs min-h-11 font-label text-label-lg text-on-surface hover:text-signal-orange transition-colors duration-state-change"
    >
      <span>{children}</span>
      <Icon name="arrow_forward" className="text-title-md text-signal-orange" />
    </a>
  )
}

export const primaryButton =
  'inline-flex items-center justify-center min-h-11 py-3 rounded bg-signal-orange text-on-signal-orange font-label text-label-lg transition-opacity duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-navy'

export const textInput =
  'w-full min-h-11 py-2 rounded-sm border border-outline bg-surface text-on-surface font-body text-body-md placeholder:text-on-surface-variant focus:border-ink-navy focus:ring-1 focus:ring-ink-navy'

export const sectionHeading =
  'font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance'
