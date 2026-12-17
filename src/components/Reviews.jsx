import { Icon, sectionHeading } from './ui.jsx'
import { RATING } from '../config.js'

// SAMPLE reviews for the demo (fictional customers). Replace with real reviews later.
const FEATURED = {
  quote:
    'I was nervous about shipping my car across the country for a new job. My advisor, Megan, called before pickup, after loading, and twice on the road. The RAV4 showed up in Austin a day early without a scratch.',
  name: 'Jessica M.',
  vehicle: '2021 Toyota RAV4',
  origin: 'Seattle, WA',
  destination: 'Austin, TX',
}

const SHORT_REVIEWS = [
  {
    quote: 'The price I was quoted was the price I paid. The driver walked around the car with me at pickup and again at delivery, right on the day they promised.',
    name: 'Daniel R.',
    route: 'Chicago, IL → Phoenix, AZ',
    vehicle: '2019 Honda Accord',
  },
  {
    quote: 'Bought a 1967 Mustang from a seller in Ohio and went enclosed. It arrived spotless, and the driver sent photos from the road.',
    name: 'Robert K.',
    route: 'Columbus, OH → Charlotte, NC',
    vehicle: '1967 Ford Mustang',
  },
]

export default function Reviews() {
  return (
    <section id="reviews" className="bg-surface-alt py-section">
      <div className="carvoy-container px-lg">
        <div className="flex flex-wrap items-end justify-between gap-lg mb-2xl">
          <h2 className={sectionHeading}>What drivers say</h2>
          <span className="font-label text-label-lg text-on-surface-variant">{RATING} Google reviews</span>
        </div>

        <div className="grid grid-cols-12 gap-lg items-stretch">
          <article className="col-span-12 lg:col-span-7 bg-surface rounded border border-outline-variant p-xl flex flex-col justify-between gap-xl">
            <div className="flex flex-col gap-lg">
              <div className="flex items-center gap-xs text-signal-orange" role="img" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Icon key={i} name="star" className="text-title-md" />
                ))}
              </div>
              <blockquote className="font-headline text-headline-md text-on-surface text-pretty">
                “{FEATURED.quote}”
              </blockquote>
            </div>

            <div className="pt-lg border-t border-outline-variant flex flex-wrap items-center justify-between gap-md">
              <div className="flex flex-col gap-xs">
                <span className="font-headline text-title-md text-on-surface">{FEATURED.name}</span>
                <span className="font-body text-body-md text-on-surface-variant">{FEATURED.vehicle}</span>
              </div>
              <div className="flex items-center gap-sm px-md py-sm rounded-sm bg-surface-alt border border-outline-variant">
                <span className="w-2 h-2 rounded-full bg-signal-orange" aria-hidden="true" />
                <span className="font-label text-label-sm text-on-surface">{FEATURED.origin}</span>
                <span className="w-6 h-0.5 bg-signal-orange" aria-hidden="true" />
                <span className="font-label text-label-sm text-on-surface">{FEATURED.destination}</span>
              </div>
            </div>
          </article>

          <div className="col-span-12 lg:col-span-5 flex flex-col gap-lg">
            {SHORT_REVIEWS.map((r, i) => (
              <article key={i} className="flex-1 bg-surface rounded border border-outline-variant p-lg flex flex-col justify-between gap-md">
                <p className="font-body text-body-lg text-on-surface text-pretty">“{r.quote}”</p>
                <div className="pt-md border-t border-outline-variant flex flex-col gap-xs">
                  <span className="font-label text-label-lg text-on-surface">{r.name}</span>
                  <div className="flex flex-wrap items-center gap-sm text-on-surface-variant">
                    <span className="font-label text-label-sm">{r.route}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-label text-label-sm">{r.vehicle}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
