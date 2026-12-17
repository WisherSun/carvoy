import { useState } from 'react'
import { Icon, Photo, primaryButton, textInput } from './ui.jsx'

const TRANSPORT_TYPES = [
  { value: 'open', label: 'Open' },
  { value: 'enclosed', label: 'Enclosed' },
]

function QuoteCard() {
  const [pickup, setPickup] = useState('')
  const [delivery, setDelivery] = useState('')
  const [transport, setTransport] = useState('open')
  const [status, setStatus] = useState({ type: 'idle' })

  function handleSubmit(e) {
    e.preventDefault()
    const from = pickup.trim()
    const to = delivery.trim()
    if (!from || !to) {
      setStatus({ type: 'error' })
      return
    }
    setStatus({ type: 'ok', from, to })
  }

  let note = 'Takes about a minute. No payment to get a quote.'
  let noteColor = 'text-on-surface-variant'
  if (status.type === 'error') {
    note = 'Enter both a pickup and delivery ZIP or city to continue to Step 2.'
    noteColor = 'text-error'
  } else if (status.type === 'ok') {
    note = `Route saved (${status.from} → ${status.to}, ${transport}). Continuing to vehicle details…`
    noteColor = 'text-on-surface'
  }

  return (
    <div className="bg-surface text-on-surface rounded border border-outline-variant p-xl shadow-lg">
      <div className="flex items-center justify-between gap-md pb-md mb-lg border-b border-outline-variant">
        <div className="flex items-center gap-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-signal-orange" aria-hidden="true" />
          <span className="w-8 h-0.5 bg-signal-orange" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full border-2 border-signal-orange bg-surface" aria-hidden="true" />
          <span className="font-headline text-title-md text-on-surface ml-xs">Start your quote</span>
        </div>
        <span className="font-label text-label-sm text-on-surface-variant tabular-nums">Step 1 of 3</span>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-md" noValidate>
        <label className="flex flex-col gap-xs w-full">
          <span className="font-label text-label-sm text-on-surface">Pickup ZIP or city</span>
          <div className="relative flex items-center">
            <Icon name="trip_origin" className="absolute left-3 text-signal-orange text-title-md pointer-events-none" />
            <input
              type="text"
              required
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              placeholder="e.g. 90210 or Los Angeles, CA"
              className={`${textInput} pl-10 pr-md`}
            />
          </div>
        </label>

        <label className="flex flex-col gap-xs w-full">
          <span className="font-label text-label-sm text-on-surface">Delivery ZIP or city</span>
          <div className="relative flex items-center">
            <Icon name="location_on" className="absolute left-3 text-ink-navy text-title-md pointer-events-none" />
            <input
              type="text"
              required
              value={delivery}
              onChange={(e) => setDelivery(e.target.value)}
              placeholder="e.g. 10001 or New York, NY"
              className={`${textInput} pl-10 pr-md`}
            />
          </div>
        </label>

        <fieldset className="flex flex-col gap-xs">
          <legend className="font-label text-label-sm text-on-surface mb-xs">Transport type</legend>
          <div className="grid grid-cols-2 gap-sm p-xs rounded-sm bg-surface-alt border border-outline-variant">
            {TRANSPORT_TYPES.map((t) => {
              const active = transport === t.value
              return (
                <button
                  key={t.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTransport(t.value)}
                  className={`min-h-11 px-md rounded-sm font-label text-label-lg border transition-colors duration-state-change flex items-center justify-center gap-xs ${
                    active
                      ? 'bg-surface text-on-surface border-signal-orange'
                      : 'bg-surface-alt text-on-surface-variant border-transparent hover:text-on-surface'
                  }`}
                >
                  {active && <span className="w-2 h-2 rounded-full bg-signal-orange" aria-hidden="true" />}
                  <span>{t.label}</span>
                </button>
              )
            })}
          </div>
        </fieldset>

        <button type="submit" className={`${primaryButton} w-full gap-sm px-lg mt-xs`}>
          <span>See my price</span>
          <Icon name="arrow_forward" className="text-title-md" />
        </button>

        <p className={`font-label text-label-sm text-center ${noteColor}`} aria-live="polite">
          {note}
        </p>
      </form>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative bg-ink-navy">
      <div className="relative w-full min-h-[600px] flex items-center overflow-hidden">
        <Photo
          src="/images/hero.jpg"
          loading="eager"
          alt="Loaded car carrier on an open American highway at golden hour"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="hero-scrim absolute inset-0" aria-hidden="true" />

        <div className="carvoy-container relative z-10 px-lg py-3xl grid grid-cols-12 gap-lg items-center">
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-lg pr-lg">
            <div className="flex items-center gap-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-signal-orange shrink-0" aria-hidden="true" />
              <span className="w-12 h-0.5 bg-signal-orange shrink-0" aria-hidden="true" />
              <span className="font-label text-label-sm text-on-navy-surface uppercase tracking-wider">All 50 US states</span>
            </div>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-ink-navy text-balance">
              Ship your car anywhere in the US
            </h1>
            <p className="font-body text-body-lg text-on-navy-surface max-w-xl text-pretty">
              Door-to-door transport with a clear price and one person to call.
            </p>
          </div>

          <div id="quote-card" className="col-span-12 lg:col-span-5">
            <QuoteCard />
          </div>
        </div>
      </div>
    </section>
  )
}
