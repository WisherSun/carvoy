import { Fragment } from 'react'
import { Icon } from './ui.jsx'
import { CARS_DELIVERED, MC, RATING, USDOT } from '../config.js'

const ITEMS = [
  { icon: 'star', iconColor: 'text-signal-orange', text: `${RATING} Google reviews` },
  { icon: 'directions_car', text: `${CARS_DELIVERED} cars delivered` },
  { icon: 'verified_user', text: 'Licensed and bonded' },
  { label: 'USDOT', text: USDOT },
  { label: 'MC', text: MC },
]

export default function TrustStrip() {
  return (
    <section aria-label="Trust and licensing credentials" className="bg-surface-alt border-b border-outline-variant">
      <div className="carvoy-container px-lg py-lg">
        <div className="flex flex-wrap items-center justify-between gap-lg">
          {ITEMS.map((item, i) => (
            <Fragment key={i}>
              {i > 0 && <div className="hidden md:block w-px h-5 bg-outline-variant" aria-hidden="true" />}
              <div className="flex items-center gap-sm">
                {item.icon && <Icon name={item.icon} className={`text-title-md ${item.iconColor ?? 'text-on-surface-variant'}`} />}
                {item.label && <span className="font-label text-label-sm text-on-surface-variant">{item.label}</span>}
                <span className={`font-label text-label-lg text-on-surface ${item.label ? 'tabular-nums' : ''}`}>{item.text}</span>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
