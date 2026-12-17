import { Icon, Photo, primaryButton, textInput } from './ui.jsx'
import { PHONE_DISPLAY, PHONE_HREF } from '../config.js'

export default function FinalCta() {
  function handleSubmit(e) {
    e.preventDefault()
    document.getElementById('quote-card')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative bg-ink-navy overflow-hidden">
      <Photo
        src="/images/cta-highway.jpg"
        alt="Open American interstate highway at dusk with a car carrier truck in the distance"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="cta-scrim absolute inset-0" aria-hidden="true" />

      <div className="carvoy-container relative z-10 px-lg py-section grid grid-cols-12 gap-xl items-center">
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-md">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-ink-navy text-balance">
            Ready to move your car?
          </h2>
          <p className="font-body text-body-lg text-on-navy-surface text-pretty">
            Start your free quote in a minute or call an advisor directly.
          </p>
          <div className="pt-sm">
            <a href={PHONE_HREF} className="inline-flex items-center gap-sm min-h-11 font-headline text-title-lg text-on-ink-navy hover:text-signal-orange transition-colors duration-state-change">
              <Icon name="call" className="text-signal-orange text-title-lg" />
              <span>{PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6">
          <form onSubmit={handleSubmit} className="bg-surface text-on-surface rounded border border-outline-variant p-lg grid grid-cols-12 gap-md items-end">
            <div className="col-span-12 sm:col-span-5">
              <label className="flex flex-col gap-xs w-full">
                <span className="font-label text-label-sm text-on-surface">Pickup ZIP or city</span>
                <input type="text" placeholder="Pickup ZIP" className={`${textInput} px-md`} />
              </label>
            </div>
            <div className="col-span-12 sm:col-span-5">
              <label className="flex flex-col gap-xs w-full">
                <span className="font-label text-label-sm text-on-surface">Delivery ZIP or city</span>
                <input type="text" placeholder="Delivery ZIP" className={`${textInput} px-md`} />
              </label>
            </div>
            <div className="col-span-12 sm:col-span-2">
              <button type="submit" className={`${primaryButton} w-full px-md`}>
                Go
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
