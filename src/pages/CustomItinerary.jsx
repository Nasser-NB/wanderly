import useDestinations from '../useDestinations'
import { planTrip } from '../tripPlan'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PackageBookingOptions from '../components/PackageBookingOptions'
import { bookingDate, bookingField, bookingQuote, bookingSearch, getBookingSelection } from '../packageBooking'
import usePackages from '../usePackages'
import '../Journey.css'

const card = 'rounded-2xl bg-white p-4 shadow-[0_1px_2px_#102a4310] sm:p-5 print:shadow-none'
const panel = 'rounded-xl bg-[#eaf2fd] p-4'
const primary = 'flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#00647d] px-3 py-2 text-center text-xs font-semibold text-white hover:bg-primary-800'
const secondary = 'inline-flex min-h-9 items-center justify-center gap-2 rounded-lg bg-[#e0edfc] px-3 py-2 text-center text-xs font-semibold text-secondary hover:bg-[#cfdef0]'
const eyebrow = 'font-label text-[.68rem] font-semibold tracking-wide text-primary-800 uppercase'

function Icon({ name, className = 'size-4' }) {
  return <svg width="16" height="16" viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><use href={`/icons.svg#${name}`} /></svg>
}

function ItineraryHero({ trip, selection }) {
  const { departure, room, travelers } = selection
  const stats = [
    ['bed', 'Stays', `${trip.accommodations.length} ${trip.accommodations.length === 1 ? 'accommodation' : 'accommodations'}`],
    ['calendar', 'Journey', `${trip.days} days / ${trip.nights} nights`],
    ['mountain', 'Experiences', `${trip.highlights.length} curated highlights`],
    ['bed', 'Room option', room?.name ?? 'Standard room'],
  ]

  return (
    <section aria-label="Trip overview" className="overflow-hidden rounded-2xl bg-[#eaf2fd] shadow-sm print:shadow-none">
      <div className="journey-overview relative isolate flex w-full items-end overflow-hidden bg-secondary-950 text-white">
        <img src={trip.image} alt={trip.alt} className="absolute inset-0 -z-10 size-full object-cover opacity-85" />
        <div className="absolute top-3 right-3 left-3 flex flex-wrap gap-2 sm:top-4 sm:left-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[.68rem] font-medium text-secondary"><Icon name="pin" className="size-3.5" />{trip.location}</span>
          <span className="rounded-full bg-[#d2e4fb] px-2.5 py-1 text-[.68rem] font-medium text-primary-800">{trip.theme}</span>
        </div>
        <div className="flex w-full flex-wrap items-end justify-between gap-x-5 gap-y-2 bg-linear-to-t from-secondary-950 via-secondary-950/75 to-transparent px-4 pt-8 pb-4 sm:px-5">
          <div><p className="text-[.65rem] font-semibold tracking-wide uppercase">Departure window</p><p className="mt-1 font-heading text-lg font-bold">{departure?.startDate ? `${bookingDate(departure.startDate)} – ${bookingDate(departure.endDate)}` : 'No departure selected'}</p></div>
          <p className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium"><span className="flex items-center gap-1.5"><Icon name="calendar" className="size-3.5" />{trip.days} days / {trip.nights} nights</span><span className="flex items-center gap-1.5"><Icon name="users" className="size-3.5" />{travelers} {travelers === 1 ? 'traveler' : 'travelers'}</span></p>
        </div>
      </div>
      <dl className="grid grid-cols-2 gap-3 px-4 py-4 lg:grid-cols-4">
        {stats.map(([icon, title, value]) => (
          <div key={title} className="flex min-w-0 items-start gap-2">
            <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-white text-primary-800"><Icon name={icon} /></span>
            <div className="min-w-0"><dt className="text-[.65rem]">{title}</dt><dd className="mt-0.5 text-xs font-semibold leading-tight text-secondary">{value}</dd></div>
          </div>
        ))}
      </dl>
    </section>
  )
}

function stageDate(departure, day) {
  const date = new Date(departure.startDate + 'T00:00:00Z')
  date.setUTCDate(date.getUTCDate() + day - 1)
  return bookingDate(date)
}

function Timeline({ itinerary, departure }) {
  const stageCount = Math.min(3, itinerary.length)
  const stages = Array.from({ length: stageCount }, (_, index) => {
    const start = Math.round(index * itinerary.length / stageCount)
    const end = Math.round((index + 1) * itinerary.length / stageCount)
    return itinerary.slice(start, end)
  })

  if (!stages.length) return null
  return (
    <section aria-labelledby="timeline-title">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 id="timeline-title" className="flex items-center gap-2 text-lg font-semibold"><Icon name="sliders" className="size-4 text-primary-800" />Day-by-Day Expedition Timeline</h2>
        <span className={eyebrow}>{stages.length} coordinated {stages.length === 1 ? 'stage' : 'stages'}</span>
      </div>
      <ol className="grid gap-3">
        {stages.map((entries, index) => {
          const first = entries[0]
          const last = entries.at(-1)
          return (
            <li key={first.day} className={`summary-stage flex items-start gap-3 break-inside-avoid ${card}`}>
              <span className={`grid size-10 shrink-0 place-items-center rounded-lg text-xs font-semibold text-white ${['bg-[#00647d]', 'bg-[#00809a]', 'bg-[#4b7a86]'][index]}`}>{first.day === last.day ? first.day : `${first.day}–${last.day}`}</span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="rounded-sm bg-[#e0edfc] px-2 py-0.5 text-[.65rem] font-medium text-primary-800">{first.day === last.day ? `Day ${first.day}` : `Days ${first.day} to ${last.day}`}</span>
                  {departure && <p className="text-[.65rem]">{stageDate(departure, first.day)}{first.day !== last.day && ` – ${stageDate(departure, last.day)}`}</p>}
                </div>
                <h3 className="mt-1.5 text-sm font-semibold">{first.title}</h3>
                <p className="mt-1 text-xs leading-relaxed">{first.description}</p>
                {entries.length > 1 && <div className="mt-2 grid gap-1.5 lg:grid-cols-2">
                  {entries.slice(1).map(day => (
                    <div key={day.day}>
                      <details className="rounded-md bg-[#eaf2fd] px-2 py-1.5 text-xs print:hidden">
                        <summary className="cursor-pointer font-medium text-secondary">Day {day.day} &middot; {day.title}</summary>
                        <p className="mt-1 leading-relaxed">{day.description}</p>
                      </details>
                      <div className="hidden py-1 text-xs print:block">
                        <h4 className="font-medium">Day {day.day} &middot; {day.title}</h4>
                        <p className="mt-1">{day.description}</p>
                      </div>
                    </div>
                  ))}
                </div>}
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function Accommodations({ trip }) {
  if (!trip.accommodations.length) return null

  return (
    <section aria-labelledby="stays-title">
      <h2 id="stays-title" className="flex items-center gap-2 text-lg font-semibold"><Icon name="bed" className="text-primary-800" />Accommodations</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {trip.accommodations.map((stay, index) => {
          const photo = stay.image ? { image: stay.image, alt: stay.alt || stay.name } : trip.gallery.find(item => item.alt.toLowerCase().includes(stay.location.toLowerCase())) ?? trip.gallery[index % trip.gallery.length] ?? { image: trip.image, alt: trip.alt }

          return (
            <article key={stay.name} className="overflow-hidden rounded-xl bg-white shadow-sm break-inside-avoid print:shadow-none">
              <div className="summary-stay-image">
                <img className="aspect-[1.9] w-full object-cover" src={photo.image} alt={photo.alt} loading="lazy" />
                <span className="absolute top-2 left-2 rounded-full bg-secondary-950/85 px-2 py-1 text-[.65rem] font-semibold text-white">{stay.image ? stay.location : `Around ${stay.location}`}</span>
              </div>
              <div className="p-4"><h3 className="font-semibold">{stay.name}</h3><p className="mt-1.5 text-xs leading-relaxed">{stay.description}</p></div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function Inclusions({ items }) {
  if (!items.length) return null

  return (
    <section className={`summary-inclusions ${panel}`} aria-labelledby="inclusions-title">
      <h2 id="inclusions-title" className="flex items-center gap-2 text-base font-semibold"><span className="grid size-8 place-items-center rounded-xl bg-white text-primary-800"><Icon name="shield" /></span>Wanderly White-Glove Inclusions</h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(item => <li key={item} className="flex items-start gap-2 rounded-lg bg-white p-3 text-xs leading-relaxed"><Icon name="check" className="size-3.5 text-primary-800" />{item}</li>)}
      </ul>
    </section>
  )
}

function FinancialSummary({ trip, selection, price }) {
  const { travelers, room } = selection
  const { bookingPolicy } = trip
  const { base, roomTotal, total, deposit } = bookingQuote(trip, selection)

  return (
    <aside className="summary-finances grid min-w-0 gap-3" aria-label="Itinerary pricing">
      <section className={card}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold">Financial Summary</h2>
          <span className="rounded-full bg-[#e0edfc] px-2.5 py-1 text-[.65rem] font-semibold text-primary-800">{travelers} {travelers === 1 ? 'traveler' : 'travelers'}</span>
        </div>
        <dl className="mt-4 grid gap-3 text-xs">
          <div className="flex justify-between gap-3"><dt className="font-medium text-secondary">Base journey<span className="mt-1 block font-normal text-secondary-600">{trip.days} days / {trip.nights} nights</span></dt><dd className="font-semibold text-secondary">{price(base)}</dd></div>
          <div className="flex justify-between gap-3"><dt className="font-medium text-secondary">Accommodation<span className="mt-1 block font-normal text-secondary-600">{room?.name ?? 'Standard room'}</span></dt><dd className="font-semibold text-secondary">{roomTotal ? price(roomTotal) : 'Included'}</dd></div>
          {trip.activities > 0 && <div className="flex justify-between"><dt>Experiences</dt><dd>{price(trip.activities)}</dd></div>}
          {trip.perks.map(([, name]) => <div className="flex justify-between gap-3" key={name}><dt>{name}</dt><dd className="text-primary-800">Included</dd></div>)}
        </dl>
        <div className={`mt-4 ${panel}`} aria-live="polite">
          <p className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1"><strong className="text-xs text-secondary">Total estimated price</strong><strong className="text-xl tracking-tight text-primary-800">{price(total)}</strong></p>
          {travelers > 0 && <p className="mt-1 text-right text-xs">{price(total / travelers)} / person</p>}
        </div>
        {travelers > 0 ? <>
          {bookingPolicy.depositPercent > 0 && <section className="mt-3 flex items-start gap-2 rounded-xl bg-[#d2e4fb] p-3 text-xs text-secondary">
            <Icon name="calendar" className="text-primary-800" />
            <div><h3 className="font-semibold">Flexible Deposit Option</h3><p className="mt-1 leading-relaxed">Sample deposit of {price(deposit)} ({bookingPolicy.depositPercent}%). The balance is due {bookingPolicy.balanceDueDaysBeforeDeparture} days before departure.</p></div>
          </section>}
          <Link className={`mt-3 print:hidden ${primary}`} to={`/checkout/${trip.id}?${trip.query ? trip.query + "&from=itinerary" : bookingSearch(selection, { from: "itinerary" })}`}>Proceed to Final Booking <Icon name="arrow" /></Link>
        </> : <p className="mt-3 text-xs" role="status">Choose an available departure to proceed.</p>}
        <Link to={trip?.query ? '/build-your-trip?' + trip.query : '/build-your-trip'} className="mt-2 flex min-h-9 items-center justify-center gap-2 rounded-lg bg-[#e0edfc] px-3 py-2 text-center text-xs font-semibold text-secondary-600 hover:bg-[#cfdef0] print:hidden"><Icon name="sliders" />Modify Configuration / Back to Trip Builder</Link>
        {bookingPolicy.freeCancellationDaysBeforeDeparture > 0 && <p className="mt-3 flex items-start gap-2 border-t border-[#e0edfc] pt-3 text-xs"><Icon name="calendar" className="text-primary-800" />Sample cancellation window: up to {bookingPolicy.freeCancellationDaysBeforeDeparture} days before departure.</p>}
      </section>
      <section className={`flex items-start gap-3 print:hidden ${card}`}>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#d2e4fb] text-primary-800"><Icon name="headset" /></span>
        <div><h2 className="text-sm font-semibold">Have custom requests?</h2><p className="mt-1 text-xs">Talk to the concierge about your itinerary.</p><a href="mailto:support@wanderlytravel.com" className="mt-2 inline-block text-xs font-semibold text-primary-800 hover:underline">Email concierge</a></div>
      </section>
    </aside>
  )
}

function ItineraryContent({ trip, packages, params, setParams }) {
  const [editing, setEditing] = useState(false)
  const [shareResult, setShareResult] = useState(null)
  const selection = getBookingSelection(trip, params)
  const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: trip.currency })
  const price = value => currency.format(value)

  async function share() {
    const url = new URL(window.location.href)
    url.search = trip.query ?? bookingSearch(selection, { trip: trip.id })
    try {
      await navigator.clipboard.writeText(url.href)
      setShareResult({ copied: true })
    } catch {
      setShareResult({ url: url.href })
    }
  }

  return (
    <>
      <header className="mb-5 grid items-end gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <p className={eyebrow}>{trip.location}</p>
          <h1 className="mt-1 max-w-xl text-3xl leading-tight font-bold tracking-tight sm:text-4xl">Your Custom {trip.name} Itinerary</h1>
          <p className="mt-2 max-w-2xl leading-relaxed">Review your personalized travel schedule, selected stays, and estimated pricing before finalizing your booking.</p>
        </div>
        <div className="summary-toolbar print:hidden">
          {trip.custom ? <Link className={secondary} to={'/build-your-trip?' + trip.query}>Edit Itinerary Options</Link> : <button className={secondary} type="button" aria-expanded={editing} aria-controls="itinerary-options" onClick={() => setEditing(current => !current)}><Icon name="sliders" />{editing ? 'Hide Itinerary Options' : 'Edit Itinerary Options'}</button>}
          <button className={secondary} type="button" onClick={share}><Icon name="users" />Share Itinerary</button>
          <button className={secondary} type="button" onClick={() => window.print()}><Icon name="bookmark" />Print / Save PDF</button>
        </div>
      </header>
      {shareResult?.copied && <p role="status" className="mb-4 text-primary-800 print:hidden">Itinerary link copied.</p>}
      {shareResult?.url && <label className="mb-4 block text-xs font-semibold text-primary-800 print:hidden">Copy this itinerary link<input value={shareResult.url} readOnly onFocus={event => event.currentTarget.select()} className={bookingField} /></label>}
      <div className="journey-columns print:block">
        <div className="grid min-w-0 gap-5">
          {!trip.custom && <section hidden={!editing} id="itinerary-options" className={`space-y-4 print:hidden ${card}`}>
            <h2 className="text-lg font-semibold">Itinerary Options</h2>
            <label className="block text-sm font-medium">Travel package
              <select className={bookingField} value={trip.id} onChange={event => { setShareResult(null); setParams({ trip: event.target.value }, { replace: true }) }}>
                {packages.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </label>
            <PackageBookingOptions trip={trip} selection={selection} price={price} onChange={next => { setShareResult(null); next.set('trip', trip.id); setParams(next, { replace: true }) }} />
          </section>}
          <ItineraryHero trip={trip} selection={selection} />
          <Timeline itinerary={trip.itinerary} departure={selection.departure?.startDate ? selection.departure : null} />
          <Accommodations trip={trip} />
          <Inclusions items={trip.inclusions} />
        </div>
        <FinancialSummary trip={trip} selection={selection} price={price} />
      </div>
    </>
  )
}

export default function CustomItinerary() {
  const [params, setParams] = useSearchParams()
  const destinationId = params.get('destination')
  const destinations = useDestinations(Boolean(destinationId))
  const packageData = usePackages(destinationId ? null : undefined)
  const catalog = destinationId ? destinations : packageData
  const packages = catalog?.data ?? []
  const requested = params.get('trip')
  const destination = destinations?.data?.find(item => item.id === destinationId)
  const trip = destinationId ? (destination && planTrip(destination, params)) : requested ? packages.find(item => item.id === requested) : packages[0]

  return (
    <>
      <div className="print:hidden"><Header /></div>
      <main className="journey-page summary-page text-sm text-secondary-700 print:bg-white">
        <div className="journey-container">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs print:hidden">
            <Link to="/" className="hover:underline">Home</Link><span aria-hidden="true">›</span>
            <Link to={trip?.query ? '/build-your-trip?' + trip.query : '/build-your-trip'} className="hover:underline">Build Your Trip</Link><span aria-hidden="true">›</span>
            <span aria-current="page" className="text-primary-800">Custom Itinerary Summary</span>
          </nav>
          {!catalog && <p role="status">Loading itinerary…</p>}
          {catalog && !trip && <section className={card}><h1 className="text-xl font-semibold">Itinerary unavailable</h1><p className="mt-2" role="alert">{catalog.error ?? 'This trip could not be found.'}</p><Link className={`mt-4 ${secondary}`} to="/packages">Browse Travel Packages</Link></section>}
          {trip && <ItineraryContent trip={trip} packages={packages} params={params} setParams={setParams} />}
        </div>
      </main>
      <div className="print:hidden"><Footer /></div>
    </>
  )
}
