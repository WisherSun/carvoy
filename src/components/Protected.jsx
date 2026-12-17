import { ArrowLink, Icon, Photo, sectionHeading } from './ui.jsx'

const CHECKS = [
  {
    title: 'Carrier cargo insurance',
    text: 'Active primary cargo coverage verified before your vehicle is ever loaded.',
  },
  {
    title: 'Condition report at pickup',
    text: 'Driver and owner note existing condition together on the Bill of Lading.',
  },
  {
    title: 'Second inspection at delivery',
    text: 'Full walk-around at your destination before final sign-off.',
  },
]

export default function Protected() {
  return (
    <section className="bg-surface py-section">
      <div className="carvoy-container px-lg grid grid-cols-12 gap-xl items-center">
        <div className="col-span-12 lg:col-span-6">
          <div className="aspect-[4/3] w-full rounded overflow-hidden border border-outline-variant bg-surface-alt">
            <Photo
              src="/images/car-protected.jpg"
              alt="Car carrier driver and vehicle owner inspecting a sedan together with a digital checklist"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6 flex flex-col gap-lg">
          <div>
            <h2 className={`${sectionHeading} mb-md`}>Your car is protected</h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Every shipment is documented in writing at pickup and verified again before you sign at delivery.
            </p>
          </div>

          <ul className="flex flex-col gap-md">
            {CHECKS.map((c) => (
              <li key={c.title} className="flex items-start gap-md p-md rounded bg-surface-alt border border-outline-variant">
                <Icon name="check_circle" className="text-signal-orange text-title-lg shrink-0 mt-0.5" />
                <div className="flex flex-col gap-xs">
                  <span className="font-headline text-title-md text-on-surface">{c.title}</span>
                  <span className="font-body text-body-md text-on-surface-variant">{c.text}</span>
                </div>
              </li>
            ))}
          </ul>

          <div>
            <ArrowLink href="#faq">How insurance works</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  )
}
