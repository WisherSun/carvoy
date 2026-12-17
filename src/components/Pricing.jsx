import { Icon, sectionHeading } from './ui.jsx'
import { POPULAR_ROUTES } from '../data/routes.js'

const FACTORS = [
  { icon: 'straighten', label: 'Distance' },
  { icon: 'directions_car', label: 'Vehicle size' },
  { icon: 'local_shipping', label: 'Open or enclosed' },
  { icon: 'build', label: 'Running condition' },
  { icon: 'calendar_month', label: 'Season' },
]

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const miles = new Intl.NumberFormat('en-US')

const HEADERS = ['Route', 'Distance', 'Transit time', 'Open from', 'Enclosed from']
const cell = 'px-lg py-md'
const muted = `${cell} whitespace-nowrap font-body text-body-md text-on-surface-variant tabular-nums`
const strong = `${cell} whitespace-nowrap font-label text-label-lg text-on-surface tabular-nums`

export default function Pricing() {
  return (
    <section id="pricing" className="bg-surface-alt py-section">
      <div className="carvoy-container px-lg grid grid-cols-12 gap-xl items-start">
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-lg">
          <div>
            <h2 className={`${sectionHeading} mb-md`}>What affects your price</h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Every quote is calculated from five clear factors—never guesswork or hidden add-ons.
            </p>
          </div>

          <ul className="flex flex-col divide-y divide-outline-variant border-y border-outline-variant">
            {FACTORS.map((f) => (
              <li key={f.label} className="py-md flex items-center gap-md">
                <Icon name={f.icon} className="text-signal-orange text-title-md shrink-0" />
                <span className="font-headline text-title-md text-on-surface">{f.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 lg:col-span-8 flex flex-col gap-md">
          <div className="flex items-center justify-between gap-md">
            <h3 className="font-headline text-title-lg text-on-surface">Popular routes</h3>
            <span className="font-label text-label-sm text-on-surface-variant">Sample estimates — get your exact price above</span>
          </div>

          <div className="w-full rounded border border-outline-variant bg-surface overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface border-b border-outline-variant">
                <tr>
                  {HEADERS.map((h) => (
                    <th key={h} scope="col" className={`${cell} font-label text-label-sm text-on-surface-variant`}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {POPULAR_ROUTES.map((r) => (
                  <tr key={r.id} className="hover:bg-surface-alt transition-colors duration-state-change">
                    <td className={`${cell} font-label text-label-lg text-on-surface`}>
                      {r.from} to {r.to}
                    </td>
                    <td className={muted}>{miles.format(r.distanceMiles)} mi</td>
                    <td className={muted}>
                      {r.transitDaysMin}–{r.transitDaysMax} days
                    </td>
                    <td className={strong}>{usd.format(r.openPriceUsd)}</td>
                    <td className={strong}>{usd.format(r.enclosedPriceUsd)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
