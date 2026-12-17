const POINTS = [
  {
    title: 'Clear pricing',
    text: 'Your quote includes carrier pay, fuel, and full cargo coverage. No surprise fees when the truck arrives.',
  },
  {
    title: 'Vetted carriers',
    text: 'Every driver is checked for active FMCSA authority, verified cargo insurance, and clean safety records.',
  },
  {
    title: 'One dedicated advisor',
    text: 'You work with one named person who knows your route and answers the phone—never a rotating call center.',
  },
  {
    title: 'Updates from pickup to delivery',
    text: 'Proactive status check-ins at dispatch, loading, transit milestones, and arrival so you never have to chase answers.',
  },
]

export default function WhyCarvoy() {
  return (
    <section className="bg-ink-navy text-on-ink-navy py-section">
      <div className="carvoy-container px-lg">
        <div className="max-w-3xl mb-3xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-ink-navy text-balance">
            Built for people who don&apos;t ship cars every day
          </h2>
        </div>

        <div className="grid grid-cols-12 gap-xl">
          {POINTS.map((p, i) => (
            <div
              key={p.title}
              className={`col-span-12 md:col-span-6 lg:col-span-3 pt-lg border-t flex flex-col gap-sm ${
                i === 0 ? 'border-signal-orange' : 'border-navy-surface'
              }`}
            >
              <h3 className="font-headline text-title-lg text-on-ink-navy">{p.title}</h3>
              <p className="font-body text-body-lg text-navy-muted text-pretty">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
