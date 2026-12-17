import { Photo, sectionHeading } from './ui.jsx'

const TILES = [
  {
    title: 'Moving to another state',
    text: 'Fly to your new home while we deliver your car to your driveway.',
    image: '/images/moving.jpg',
    alt: 'Family packing an SUV for an interstate move at golden hour',
    span: 'col-span-12 lg:col-span-7 min-h-[340px]',
    pad: 'p-xl',
  },
  {
    title: 'Bought a car online',
    text: 'Pickup directly from out-of-state dealers or private sellers.',
    image: '/images/bought-online.jpg',
    alt: 'Freshly delivered sedan parked on a tree-lined street at golden hour',
    span: 'col-span-12 lg:col-span-5 min-h-[340px]',
    pad: 'p-xl',
  },
  {
    title: 'Military PCS',
    text: 'Base-to-base coordination built around your orders.',
    image: '/images/military.jpg',
    alt: 'Military family preparing a vehicle for PCS relocation',
    span: 'col-span-12 md:col-span-6 lg:col-span-4 min-h-[280px]',
    pad: 'p-lg',
  },
  {
    title: 'Snowbirds',
    text: 'Seasonal round-trip transport between northern and southern homes.',
    image: '/images/snowbirds.jpg',
    alt: 'Coupe driving along a warm coastal highway at golden hour',
    span: 'col-span-12 md:col-span-6 lg:col-span-4 min-h-[280px]',
    pad: 'p-lg',
  },
  {
    title: 'College students',
    text: 'Safe campus delivery at the start and end of every semester.',
    image: '/images/college.jpg',
    alt: 'College student loading luggage into a hatchback on campus',
    span: 'col-span-12 md:col-span-6 lg:col-span-4 min-h-[280px]',
    pad: 'p-lg',
  },
]

export default function WhoWeHelp() {
  return (
    <section className="bg-surface py-section">
      <div className="carvoy-container px-lg">
        <div className="grid grid-cols-12 gap-lg items-end mb-2xl">
          <div className="col-span-12 lg:col-span-6">
            <h2 className={sectionHeading}>Who we help</h2>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Whether you are relocating a family vehicle or moving inventory across state lines, we match the carrier to your schedule.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-lg">
          {TILES.map((t) => (
            <div key={t.title} className={`${t.span} relative rounded overflow-hidden bg-ink-navy`}>
              <Photo src={t.image} alt={t.alt} className="absolute inset-0 w-full h-full object-cover" />
              <div className="mosaic-scrim absolute inset-0" aria-hidden="true" />
              <div className={`relative z-10 h-full ${t.pad} flex flex-col justify-end`}>
                <h3 className="font-headline text-title-lg text-on-ink-navy">{t.title}</h3>
                <p className="font-body text-body-md text-on-navy-surface mt-xs">{t.text}</p>
              </div>
            </div>
          ))}

          <div className="col-span-12 relative rounded overflow-hidden min-h-[240px] bg-ink-navy">
            <Photo
              src="/images/dealers.jpg"
              alt="Row of clean vehicles lined up on a dealer logistics lot at golden hour"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="hero-scrim absolute inset-0" aria-hidden="true" />
            <div className="relative z-10 h-full min-h-[240px] p-xl flex flex-col justify-center max-w-xl">
              <h3 className="font-headline text-headline-md text-on-ink-navy">Dealers and fleets</h3>
              <p className="font-body text-body-lg text-on-navy-surface mt-xs">
                Dedicated dispatch for multi-unit moves, auction pickups, and corporate fleet transfers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
