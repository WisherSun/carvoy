import { Logo } from './ui.jsx'
import { ADDRESS, EMAIL_DISPLAY, EMAIL_HREF, HOURS, MC, PHONE_DISPLAY, PHONE_HREF, USDOT } from '../config.js'

const COLUMNS = [
  {
    title: 'Services',
    links: [
      { href: '#services', label: 'Open transport' },
      { href: '#services', label: 'Enclosed transport' },
      { href: '#quote-card', label: 'Door-to-door delivery' },
      { href: '#services', label: 'Dealers and fleets' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '#how-it-works', label: 'How it works' },
      { href: '#reviews', label: 'Reviews' },
      { href: '#track', label: 'Track shipment' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { href: '#pricing', label: 'Pricing factors' },
      { href: '#faq', label: 'How insurance works' },
      { href: '#faq', label: 'FAQ' },
    ],
  },
]

const colClass = 'col-span-6 sm:col-span-3 lg:col-span-2 flex flex-col gap-sm'
const headClass = 'font-label text-label-lg text-on-ink-navy mb-xs'
const linkClass = 'min-h-11 inline-flex items-center font-body text-body-md text-navy-muted hover:text-on-ink-navy'

export default function Footer() {
  return (
    <footer className="bg-ink-navy text-on-ink-navy border-t border-navy-surface">
      <div className="carvoy-container px-lg py-3xl">
        <div className="grid grid-cols-12 gap-xl pb-2xl border-b border-navy-surface">
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-md">
            <div className="flex items-center gap-sm">
              <Logo size={24} bg="#243144" />
              <span className="font-headline text-title-lg text-on-ink-navy">CARVOY</span>
            </div>
            <p className="font-body text-body-md text-navy-muted max-w-sm">
              Nationwide door-to-door auto transport with transparent pricing and one dedicated advisor.
            </p>
            <p className="font-label text-label-sm text-on-navy-surface">Hours: {HOURS}</p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} className={colClass}>
              <h3 className={headClass}>{col.title}</h3>
              {col.links.map((l) => (
                <a key={l.label} href={l.href} className={linkClass}>
                  {l.label}
                </a>
              ))}
            </div>
          ))}

          <div className={colClass}>
            <h3 className={headClass}>Contact</h3>
            <a href={PHONE_HREF} className="min-h-11 inline-flex items-center font-body text-body-md text-on-ink-navy hover:text-signal-orange">
              {PHONE_DISPLAY}
            </a>
            <a href={EMAIL_HREF} className={linkClass}>
              {EMAIL_DISPLAY}
            </a>
            <span className="font-body text-body-md text-navy-muted">{ADDRESS}</span>
          </div>
        </div>

        <div className="pt-xl flex flex-col lg:flex-row lg:items-center justify-between gap-md">
          <div className="flex flex-col gap-xs">
            <p className="font-label text-label-sm text-on-navy-surface">
              USDOT {USDOT} · MC {MC}
            </p>
            <p className="font-body text-body-md text-navy-muted">
              CARVOY is a licensed auto transport broker (not a motor carrier) that connects vehicle owners with vetted, insured FMCSA-authorized carriers.
            </p>
          </div>
          <div className="flex items-center gap-lg shrink-0">
            <a href="#privacy" className="min-h-11 inline-flex items-center font-label text-label-sm text-navy-muted hover:text-on-ink-navy">
              Privacy
            </a>
            <a href="#terms" className="min-h-11 inline-flex items-center font-label text-label-sm text-navy-muted hover:text-on-ink-navy">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
