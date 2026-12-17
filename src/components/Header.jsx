import { Icon, Logo, primaryButton } from './ui.jsx'
import { PHONE_DISPLAY, PHONE_HREF } from '../config.js'

const NAV = [
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#services', label: 'Services' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'Help' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-outline-variant">
      <div className="carvoy-container px-lg h-20 flex items-center justify-between gap-lg">
        <a href="#top" className="flex items-center gap-sm min-h-11 shrink-0 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink-navy">
          <Logo />
          <span className="font-headline text-title-lg tracking-tight text-ink-navy">CARVOY</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-lg">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="min-h-11 inline-flex items-center font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-md shrink-0">
          <a href="#track" className="hidden xl:inline-flex items-center gap-xs min-h-11 px-sm font-label text-label-lg text-on-surface hover:text-on-surface-variant transition-colors duration-state-change">
            <Icon name="route" className="text-title-md text-signal-orange" />
            <span>Track shipment</span>
          </a>
          <a href={PHONE_HREF} className="inline-flex items-center gap-xs min-h-11 px-sm font-label text-label-lg text-on-surface hover:text-on-surface-variant transition-colors duration-state-change">
            <Icon name="call" className="text-title-md" />
            <span>{PHONE_DISPLAY}</span>
          </a>
          <a href="#quote-card" className={`${primaryButton} px-lg`}>
            Get a free quote
          </a>
        </div>
      </div>
    </header>
  )
}
