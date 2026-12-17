import { Icon, sectionHeading } from './ui.jsx'
import { PHONE_DISPLAY, PHONE_HREF } from '../config.js'

const QUESTIONS = [
  {
    q: 'How much does it cost?',
    a: 'Cost depends on route distance, vehicle size, open or enclosed trailer selection, running condition, and seasonal carrier demand. Your quote is locked before dispatch with no hidden fees.',
  },
  {
    q: 'How long does it take?',
    a: 'Regional shipments typically arrive in a few days, while coast-to-coast routes take roughly a week. Federal hours-of-service rules govern daily driving limits for safety.',
  },
  {
    q: 'Is my car insured?',
    a: 'Yes. Every assigned carrier carries active primary cargo insurance, verified before dispatch, and both pickup and delivery inspections are documented on the Bill of Lading.',
  },
  {
    q: 'Open or enclosed?',
    a: 'Open transport is the standard, most economical choice for everyday cars. Enclosed transport shields classic, luxury, and low-clearance vehicles inside a hard-sided trailer.',
  },
  {
    q: 'Can I leave items inside?',
    a: 'Most carriers allow up to 100 lbs of personal belongings secured in the trunk or below the window line, though carrier cargo insurance covers the vehicle itself rather than loose items.',
  },
  {
    q: 'Do I need to be there?',
    a: 'You—or any trusted adult you designate—need to be present at pickup and delivery to hand over keys and sign the inspection report.',
  },
  {
    q: 'Can you ship a car that doesn’t run?',
    a: 'Yes. As long as the vehicle rolls, steers, and brakes, we dispatch a carrier equipped with a winch to load and unload it safely.',
  },
  {
    q: 'How far ahead should I book?',
    a: 'Booking one to two weeks ahead gives you the widest carrier selection and steadier pricing, though expedited dispatch is often available on shorter notice.',
  },
]

export default function Faq() {
  return (
    <section id="faq" className="bg-surface py-section">
      <div className="carvoy-container px-lg grid grid-cols-12 gap-xl items-start">
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-lg">
          <div>
            <h2 className={`${sectionHeading} mb-md`}>Frequently asked questions</h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Straight answers before you book. Have a specific route or vehicle question?
            </p>
          </div>

          <div className="p-lg rounded bg-surface-alt border border-outline-variant flex flex-col gap-sm">
            <span className="font-label text-label-sm text-on-surface-variant">Talk to an advisor</span>
            <a href={PHONE_HREF} className="inline-flex items-center gap-sm min-h-11 font-headline text-title-lg text-on-surface hover:text-signal-orange transition-colors duration-state-change">
              <Icon name="call" className="text-signal-orange text-title-lg" />
              <span>{PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <div className="border-y border-outline-variant divide-y divide-outline-variant">
            {QUESTIONS.map((item, i) => (
              <details key={item.q} open={i === 0} className="py-md">
                <summary className="flex items-center justify-between gap-md min-h-11 cursor-pointer list-none font-title text-title-md text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink-navy">
                  <span>{item.q}</span>
                  <Icon name="expand_more" className="accordion-chevron text-on-surface-variant transition-transform duration-state-change ease-state-change" />
                </summary>
                <div className="pt-sm pb-xs pr-xl">
                  <p className="font-body text-body-lg text-on-surface-variant">{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
