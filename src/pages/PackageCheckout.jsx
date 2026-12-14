import { createBooking } from '../bookingApi'
import { today, addDays, planTrip } from '../tripPlan'
import useDestinations from '../useDestinations'
import PackageBookingOptions from '../components/PackageBookingOptions'
import { useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { availableUpgrades, bookingDate, bookingQuote, bookingSearch, getBookingSelection } from '../packageBooking'
import usePackages from '../usePackages'
import '../Journey.css'

const card = 'rounded-2xl bg-white p-5 shadow-[0_1px_2px_#102a4310] sm:p-6'
const panel = 'rounded-xl bg-[#f1f6fd] p-4'
const field = 'mt-1.5 min-h-10 w-full rounded-lg bg-[#eaf2fd] px-3 py-2 text-sm text-secondary'
const label = 'font-label text-[.68rem] font-medium tracking-wide text-secondary-700 uppercase'
const secondary = 'inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#e0edfc] px-4 py-2.5 text-center font-semibold text-secondary hover:bg-[#d3e6fa]'
const steps = ['Select trip', 'Dates & travelers', 'Review', 'Confirmation']

function Icon({ name, className = 'size-4' }) {
  return <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><use href={`/icons.svg#${name}`} /></svg>
}

function Progress({ review }) {
  const active = review ? 2 : 1
  return (
    <div className={`mb-7 ${card}`}>
      <ol className="grid grid-cols-2 gap-4 sm:grid-cols-4" aria-label="Booking progress">
        {steps.map((title, index) => (
          <li key={title} aria-current={index === active ? 'step' : undefined} className="flex items-center gap-2.5">
            <span className={`grid size-8 shrink-0 place-items-center rounded-full text-xs font-semibold ${index === active ? 'bg-[#00647d] text-white ring-4 ring-[#c8edf3]' : index < active ? 'bg-[#4c7884] text-white' : 'bg-[#eaf2fd] text-secondary-600'}`}>
              {index < active ? <Icon name="check" /> : index + 1}
            </span>
            <div className={index <= active ? 'text-secondary' : 'text-secondary-600'}>
              <p className="text-[.65rem] font-medium">Step {index + 1}</p>
              <p className="mt-0.5 text-xs font-semibold sm:text-sm">{title}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-4 h-1 rounded-full bg-[#eaf2fd]" aria-hidden="true"><div className="h-1 rounded-full bg-[#00647d]" style={{ width: review ? '75%' : '50%' }} /></div>
    </div>
  )
}

function Field({ title, className = '', children }) {
  return <label className={`min-w-0 ${className}`}><span className={label}>{title}</span>{children}</label>
}

function GuestCard({ index }) {
  const lead = index === 0

  return (
    <section className={card} aria-labelledby={`traveler-title-${index}`}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className={`grid size-8 place-items-center rounded-full text-xs font-semibold text-primary-800 ${lead ? 'bg-[#b8e9f5]' : 'bg-[#e0edfc]'}`} aria-hidden="true">{index + 1}</span>
          <h2 id={`traveler-title-${index}`} className="text-base font-semibold">{lead ? 'Lead Traveler (Adult 1)' : `Traveler ${index + 1} (Adult ${index + 1})`}</h2>
        </div>
        <span className="rounded-md bg-[#e6f0ff] px-2 py-1 text-[.67rem] font-medium text-secondary">{lead ? 'Primary Contact' : 'Accompanying Guest'}</span>
      </div>
      <div className="grid gap-x-4 gap-y-3 sm:grid-cols-2">
        <Field title="Full name">
          <input className={field} required pattern=".*\S.*" name={`guest-${index}-name`} placeholder={lead ? 'Julian Vance' : 'Elena Rossi Vance'} autoComplete={`section-guest${index} name`} />
        </Field>
        {lead && <>
          <Field title="Email address"><input className={field} required type="email" name="lead-email" placeholder="traveler@example.com" autoComplete="email" /></Field>
          <Field title="Phone number"><input className={field} required type="tel" pattern="(?:[^0-9]*[0-9]){7,15}[^0-9]*" title="Include 7 to 15 digits" name="lead-phone" placeholder="+1 (555) 010-1234" autoComplete="tel" /></Field>
        </>}

      </div>
    </section>
  )
}

function Enhancements({ upgrades, selected, onToggle, price }) {
  return (
    <section className={card} aria-labelledby="enhancements-title">
      <p className={label}>Optional extras</p>
      <h2 id="enhancements-title" className="mt-1 text-lg font-semibold">Enhancements & requests</h2>
      {upgrades.length > 0 && <div className="mt-4 grid gap-3">
        {upgrades.map(extra => (
          <label key={extra.id} className={`flex items-start gap-3 ${panel}`}>
            <input className="mt-0.5 size-4 shrink-0 accent-[#006b83]" type="checkbox" checked={selected.includes(extra.id)} onChange={() => onToggle(extra.id)} />
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-semibold text-secondary">{extra.name}</span>
                {extra.note && <span className="rounded-sm bg-[#bce8f2] px-1.5 py-0.5 text-[.65rem] font-medium text-primary-900">{extra.note}</span>}
              </span>
              <span className="mt-1 block text-xs leading-relaxed">{extra.detail}</span>
            </span>
            <strong className="whitespace-nowrap text-sm text-secondary">+{price(extra.amount)}</strong>
          </label>
        ))}
      </div>}
      <div className="mt-4">
        <Field title="Special requests to concierge (optional)">
          <textarea className={field} name="requests" rows="3" placeholder="Share dietary preferences, accessibility needs, or a special occasion." />
        </Field>
      </div>
    </section>
  )
}

function QuoteRow({ icon, title, children }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="flex items-start gap-1.5">{icon && <Icon name={icon} className="size-3.5 text-primary-800" />}{title}</dt>
      <dd className="max-w-[64%] text-right font-medium text-secondary">{children}</dd>
    </div>
  )
}

function BookingSummary({ trip, selection, quote, price }) {
  const { departure, travelers, room } = selection
  const { bookingPolicy } = trip
  const dueDate = new Date(departure.startDate + 'T00:00:00Z')
  dueDate.setUTCDate(dueDate.getUTCDate() - bookingPolicy.balanceDueDaysBeforeDeparture)

  return (
    <aside className="grid gap-4" aria-label="Booking summary">
      <section className={card}>
        <div className="flex items-start gap-3">
          <img src={trip.image} alt={trip.alt} className="size-18 shrink-0 rounded-xl object-cover lg:size-23" />
          <div className="min-w-0">
            <span className="inline-block rounded-sm bg-[#bce8f2] px-1.5 py-0.5 text-[.65rem] font-medium text-primary-900">{trip.region}</span>
            <h2 className="mt-1 text-base font-semibold leading-snug">{trip.name}</h2>
            <p className="mt-1 text-xs"><span className="text-primary-800" aria-hidden="true">★</span> {trip.rating.toFixed(2)} ({trip.reviewCount} sample ratings)</p>
          </div>
        </div>
        <dl className={`mt-4 grid gap-2 text-xs ${panel}`}>
          <QuoteRow icon="calendar" title="Duration">{trip.days} days / {trip.nights} nights <span className="block">{departure.startDate ? bookingDate(departure.startDate) + ' – ' + bookingDate(departure.endDate) : 'Select a date'}</span></QuoteRow>
          <QuoteRow icon="users" title="Travelers">{travelers} {travelers === 1 ? 'adult' : 'adults'}</QuoteRow>
          <QuoteRow icon="bed" title="Accommodation">{room?.name ?? 'Standard room'}</QuoteRow>
        </dl>
        <dl className="mt-4 grid gap-2 text-xs" aria-label="Itemized charges">
          <QuoteRow title={`Base journey (${travelers} × ${price(trip.price)})`}>{price(quote.base)}</QuoteRow>
          <QuoteRow title="Room supplement">{quote.roomTotal > 0 ? price(quote.roomTotal) : 'Included'}</QuoteRow>
          {trip.activities > 0 && <QuoteRow title="Experiences">{price(trip.activities)}</QuoteRow>}
          {quote.upgrades.map(extra => <QuoteRow key={extra.id} title={extra.name}>{price(extra.amount)}</QuoteRow>)}
        </dl>
        <div className="mt-4 rounded-xl bg-[#e0edfc] p-4" aria-live="polite">
          <p className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 font-semibold text-secondary"><span>Total estimated price</span><strong className="text-2xl font-semibold tracking-tight text-primary-800">{price(quote.total)}</strong></p>
          <p className="mt-1 text-xs">Estimated in {trip.currency}</p>
        </div>
        {bookingPolicy.depositPercent > 0 && <div className="mt-3 flex gap-2 rounded-xl bg-[#bce8f2] p-4 text-primary-900">
          <Icon name="calendar" />
          <div><h3 className="font-semibold">Flexible Deposit Option</h3><p className="mt-1 text-xs leading-relaxed">{price(quote.deposit)} ({bookingPolicy.depositPercent}%) sample deposit. Remaining balance due {bookingDate(dueDate)}.</p></div>
        </div>}
      </section>
      <section className={`flex items-start gap-3 ${card}`}>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#d9eaff] text-primary-800"><Icon name="headset" /></span>
        <div>
          <h2 className="font-semibold">Dedicated Concierge Desk</h2>
          <p className="mt-1 text-xs">Questions about dates, rooms, or dietary adjustments?</p>
          <div className="mt-2 flex flex-wrap gap-2 text-xs text-primary-800">
            <a href="tel:+18005926337" className="rounded-full bg-[#eaf2fd] px-3 py-1 hover:underline">+1 (800) 592–6337</a>
            <a href="mailto:support@wanderlytravel.com" className="rounded-full bg-[#eaf2fd] px-3 py-1 hover:underline">Email concierge</a>
          </div>
        </div>
      </section>
    </aside>
  )
}

function CheckoutContent({ trip, params }) {
  const navigate = useNavigate()
  const [options, setOptions] = useState(params)
  const [date, setDate] = useState(trip.startDate ?? '')
  const [review, setReview] = useState(null)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState([])
  const selection = getBookingSelection(trip, options)
  if (trip.flexible) {
    selection.departure = { startDate: date, endDate: date ? addDays(date, trip.nights) : '' }
  }
  const { travelers, departure, room } = selection
  const upgrades = availableUpgrades(trip, travelers)
  const quote = bookingQuote(trip, selection, selected)
  const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: trip.currency })
  const price = amount => formatter.format(amount)
  const fromSummary = params.get('from') === 'itinerary'
  const back = fromSummary ? '/itinerary-summary?' + (trip.query ?? bookingSearch(selection, { trip: trip.id }))
    : trip.flexible ? '/destinations/' + trip.destinationIds[0] + '?' + new URLSearchParams({ travelers, departure: date })
    : '/packages/' + trip.id + '?' + bookingSearch(selection)
  const backLabel = fromSummary ? 'Return to Itinerary Summary' : trip.flexible ? 'Return to Destination' : 'Return to Package Details'

  function reviewTravelers(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const names = Array.from({ length: travelers }, (_, i) => fields.get('guest-' + i + '-name').trim())
    setReview({ names, email: fields.get('lead-email'), phone: fields.get('lead-phone'), requests: fields.get('requests') })
    setError('')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  async function confirm() {
    if (sending) return
    if (!departure?.startDate || departure.startDate < today()) {
      setError('Choose a current or future departure before confirming.')
      return
    }
    setSending(true)
    setError('')
    try {
      // Only trip details belong in the public demo API.
      const booking = await createBooking({
        destinationId: String(trip.destinationIds[0]),
        destinationName: trip.location || trip.name,
        packageName: trip.name,
        travelDate: departure.startDate,
        days: trip.days,
        guests: travelers,
        pricePerPerson: trip.price,
        total: quote.total,
        accommodation: room?.name,
        roomTotal: quote.roomTotal,
        activities: trip.activities ?? 0,
        experiences: trip.custom ? trip.highlights.map(item => item.title) : [],
        pace: trip.custom ? trip.theme : '',
        upgrades: quote.upgrades.map(({ name, amount }) => ({ name, amount })),
      })
      if (!booking?.id) throw new Error('Missing confirmation reference')
      navigate('/booking-confirmation/' + encodeURIComponent(booking.id), { replace: true })
    } catch {
      setError('We could not confirm your booking. Please check your connection and try again.')
      setSending(false)
    }
  }

  if (!selection.travelers) return <section className={card}><h1 className="text-2xl font-bold">No available spaces for this departure</h1><Link className={`mt-4 ${secondary}`} to={back}>{backLabel}</Link></section>

  function toggleUpgrade(id) {
    const next = selected.includes(id) ? selected.filter(item => item !== id) : [...selected, id]
    setSelected(next)
  }

  return (
    <>
      <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs" aria-label="Breadcrumb">
        <Link to="/" className="hover:underline">Home</Link><span aria-hidden="true">›</span>
        <Link to="/packages" className="hover:underline">Travel Packages</Link><span aria-hidden="true">›</span>
        <Link to={back} className="hover:underline">{trip.name}</Link><span aria-hidden="true">›</span>
        <span aria-current="page" className="text-primary-800">Booking Checkout</span>
      </nav>
      <Progress review={review} />
      <div className="journey-columns checkout-columns">
        {review && <section className={card}>
          <h1 className="text-2xl font-bold">Review your booking</h1>
          <p className="mt-3">{trip.name} · {bookingDate(departure.startDate)}</p>
          <p className="mt-3 font-semibold">Travelers</p>
          <ol className="list-inside list-decimal wrap-anywhere">{review.names.map((name, i) => <li key={i}>{name}</li>)}</ol>
          <p className="mt-3 wrap-anywhere">{review.email} · {review.phone}</p>
          {review.requests && <p className="mt-3 wrap-anywhere">Requests: {review.requests}</p>}
          <p className="my-5">This is a simulated booking. No money will be charged.</p>
          {error && <p role="alert" className="mb-3 text-error">{error}</p>}
          <div className="flex flex-wrap gap-3">
            <button type="button" disabled={sending} className={secondary} onClick={() => setReview(null)}>Edit details</button>
            <button type="button" disabled={sending} onClick={confirm} className="rounded-lg bg-primary px-5 py-3 font-semibold text-white disabled:opacity-60">{sending ? 'Confirming…' : 'Confirm booking · ' + price(quote.total)}</button>
          </div>
        </section>}
        <form className={review ? 'hidden' : 'grid gap-5'} onSubmit={reviewTravelers} aria-labelledby="traveler-details-title">
          <div>
            <p className={label}>Guest verification</p>
            <h1 id="traveler-details-title" className="mt-1 text-3xl leading-tight font-bold tracking-tight sm:text-[2rem]">Lead Traveler & Guest Information</h1>
            <p className="mt-2 text-xs text-secondary-600">Use sample details. Names, contact details and requests are only used for review on this device.</p>
          </div>
          <section className={card}>
            {trip.flexible ? <Field title="Departure date">
              <input className={field} type="date" required min={today()} value={date} onChange={event => setDate(event.target.value)} />
            </Field> : <PackageBookingOptions checkout trip={trip} selection={selection} price={price} onChange={setOptions} />}
          </section>
          {Array.from({ length: selection.travelers }, (_, index) => <GuestCard key={index} index={index} />)}
          <Enhancements upgrades={upgrades} selected={selected} onToggle={toggleUpgrade} price={price} />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link to={back} className={secondary}>{backLabel}</Link>
            <button type="submit" className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-lg bg-primary px-4 py-2.5 font-semibold text-white">Review booking <Icon name="arrow" /></button>
          </div>
        </form>
        <BookingSummary trip={trip} selection={selection} quote={quote} price={price} />
      </div>
    </>
  )
}

export default function PackageCheckout() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const flexible = id.startsWith('destination-')
  const destinations = useDestinations(flexible)
  const packageData = usePackages(flexible ? null : id)
  const destination = destinations?.data?.find(item => 'destination-' + item.id === id)
  const result = !flexible ? packageData : destination
    ? { data: planTrip(destination, params, params.get('from') === 'itinerary') }
    : destinations && { error: destinations.error ?? 'This destination could not be found.' }
  return (
    <>
      <Header />
      <main className="journey-page checkout-page text-sm text-secondary-700">
        <div className="journey-container">
          {!result && <p role="status">Loading checkout…</p>}
          {result?.error && <section className={card}><p role="alert">{result.error}</p><Link className={`mt-4 ${secondary}`} to="/packages">Browse travel packages</Link></section>}
          {result?.data && <CheckoutContent key={id + params.toString()} trip={result.data} params={params} />}
        </div>
      </main>
      <Footer />
    </>
  )
}
