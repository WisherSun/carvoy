import { Icon, sectionHeading } from './ui.jsx'

const STEPS = [
  {
    tag: 'Pickup & pricing',
    title: 'Get your quote',
    text: 'Enter your pickup and delivery ZIP codes to lock in an upfront, all-inclusive price with no deposit due today.',
    marker: (
      <div className="w-10 h-10 rounded-full bg-surface border-2 border-signal-orange flex items-center justify-center shrink-0">
        <span className="w-3 h-3 rounded-full bg-signal-orange" aria-hidden="true" />
      </div>
    ),
  },
  {
    tag: 'Carrier dispatch',
    title: 'We match you with a vetted carrier',
    text: 'Your advisor assigns an insured, FMCSA-verified driver on your exact route and shares their direct contact details.',
    marker: (
      <div className="w-10 h-10 rounded-full bg-surface border-2 border-signal-orange flex items-center justify-center shrink-0">
        <Icon name="local_shipping" className="text-signal-orange text-title-md" />
      </div>
    ),
  },
  {
    tag: 'Door-to-door handoff',
    title: 'Inspect and receive your car',
    text: 'Walk around the vehicle with the driver at delivery, sign the final inspection report, and take back your keys.',
    marker: (
      <div className="w-10 h-10 rounded-full bg-signal-orange flex items-center justify-center shrink-0">
        <Icon name="location_on" className="text-on-signal-orange text-title-md" />
      </div>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-surface py-section">
      <div className="carvoy-container px-lg">
        <div className="grid grid-cols-12 gap-lg items-end mb-3xl">
          <div className="col-span-12 lg:col-span-7">
            <h2 className={sectionHeading}>How it works</h2>
          </div>
          <div className="col-span-12 lg:col-span-5">
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Three straightforward steps from your driveway to delivery, with one advisor tracking every mile.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-5 left-4 right-1/3 h-0.5 bg-signal-orange" aria-hidden="true" />
          <div className="grid grid-cols-12 gap-xl relative z-10">
            {STEPS.map((step) => (
              <div key={step.title} className="col-span-12 lg:col-span-4 flex flex-col gap-md">
                <div className="flex items-center gap-sm">
                  {step.marker}
                  <span className="bg-surface px-sm font-label text-label-sm text-on-surface-variant">{step.tag}</span>
                </div>
                <h3 className="font-headline text-title-lg text-on-surface">{step.title}</h3>
                <p className="font-body text-body-lg text-on-surface-variant text-pretty">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
