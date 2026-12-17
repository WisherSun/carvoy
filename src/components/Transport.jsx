import { ArrowLink, Photo, sectionHeading } from './ui.jsx'

const OPTIONS = [
  {
    title: 'Open transport',
    image: '/images/open-transport.jpg',
    alt: 'Open multi-car carrier transporting everyday sedans on a US highway at golden hour',
    text: 'Most affordable and standard for everyday cars. Your vehicle rides on an open two-tier carrier—the same trucks dealerships rely on nationwide.',
    bestFor: 'Daily drivers, family SUVs, sedans, and standard pickup trucks.',
    cta: 'Get an open transport quote',
  },
  {
    title: 'Enclosed transport',
    image: '/images/enclosed-transport.jpg',
    alt: 'Enclosed auto transport trailer loading a classic sports car at golden hour',
    text: 'Full hard-sided protection from weather, road debris, and dust, with hydraulic liftgates built for low-clearance vehicles.',
    bestFor: 'Classic, luxury, collector, electric, and low-clearance cars.',
    cta: 'Get an enclosed transport quote',
  },
]

export default function Transport() {
  return (
    <section id="services" className="bg-surface-alt py-section">
      <div className="carvoy-container px-lg">
        <div className="max-w-2xl mb-2xl">
          <h2 className={`${sectionHeading} mb-md`}>Choose your transport</h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Both options include door-to-door pickup, carrier cargo insurance, and a dedicated advisor from dispatch to drop-off.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-lg items-stretch">
          {OPTIONS.map((o) => (
            <article key={o.title} className="col-span-12 lg:col-span-6 bg-surface rounded border border-outline-variant overflow-hidden flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden bg-ink-navy">
                <Photo src={o.image} alt={o.alt} className="w-full h-full object-cover" />
              </div>
              <div className="p-xl flex-1 flex flex-col justify-between gap-lg">
                <div className="flex flex-col gap-sm">
                  <h3 className="font-headline text-headline-md text-on-surface">{o.title}</h3>
                  <p className="font-body text-body-lg text-on-surface-variant text-pretty">{o.text}</p>
                  <p className="font-body text-body-md text-on-surface pt-sm border-t border-outline-variant mt-sm">
                    <strong className="font-bold">Best for:</strong> {o.bestFor}
                  </p>
                </div>
                <div>
                  <ArrowLink href="#quote-card">{o.cta}</ArrowLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
