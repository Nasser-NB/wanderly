import { Link, useLocation, useSearchParams } from 'react-router'
import { formatPackagePrice } from '../packageApi'
import { bookingQuote, bookingSearch, getBookingSelection } from '../packageBooking'
import PackageBookingOptions from './PackageBookingOptions'

function ReservationIcon({ name, className = 'size-3.5' }) {
  return <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><use href={`/icons.svg#${name}`} /></svg>
}

const utility = 'flex min-h-9 items-center justify-center gap-1.5 rounded-lg bg-[#e3effd] px-1.5 py-2 text-center text-[.7rem] font-semibold text-primary-800 hover:bg-[#d4e6fc]'

export default function PackageReservation({ trip, isSaved, onSave }) {
  const { state } = useLocation()
  const [params, setParams] = useSearchParams()
  const selection = getBookingSelection(trip, params)
  const { base, roomTotal, total, deposit } = bookingQuote(trip, selection)
  const price = amount => formatPackagePrice(amount, trip.currency)

  return (
    <aside className="grid gap-3 lg:sticky lg:top-4 lg:col-start-2 lg:row-start-1" aria-label="Booking estimate">
      <section className="rounded-2xl bg-white p-4 shadow-[0_2px_5px_#102a4314] sm:p-5">
        <div className="mb-4 flex items-start justify-between gap-2">
          <div>
            <p className="text-[.65rem] font-medium tracking-wide text-secondary-600 uppercase">All-inclusive pricing</p>
            <p className="mt-1 text-[.65rem] font-medium tracking-wide text-secondary-600 uppercase">From</p>
            <p className="text-2xl font-semibold tracking-tight text-secondary">{price(trip.price)} <span className="text-xs font-normal tracking-normal">/ {trip.bookingPolicy.priceUnit}</span></p>
          </div>
          <span className="rounded-full bg-[#d2e4fb] px-2.5 py-1 text-[.65rem] font-semibold text-primary-800">Curated departure</span>
        </div>
        <PackageBookingOptions compact trip={trip} selection={selection} price={price} onChange={next => setParams(next, { replace: true, state, preventScrollReset: true })} />
        {selection.travelers > 0 && <>
          <div className="mt-4 rounded-xl bg-[#e3effd] p-3" aria-live="polite">
            <dl className="grid gap-1.5 text-xs">
              <div className="flex justify-between gap-2"><dt>Base fare ({selection.travelers} × {price(trip.price)})</dt><dd>{price(base)}</dd></div>
              <div className="flex justify-between gap-2"><dt>Accommodation supplement</dt><dd>{roomTotal ? price(roomTotal) : 'Included'}</dd></div>
            </dl>
            <div className="mt-2 flex items-center justify-between gap-2 border-t border-primary-700/15 pt-2 text-secondary"><span className="text-sm font-semibold">Estimated Total</span><strong className="text-xl font-bold text-primary-800">{price(total)}</strong></div>
          </div>
          <Link className="mt-3 flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#00627a] px-4 py-2 text-center font-semibold text-white hover:bg-primary-800" to={`/checkout/${trip.id}?${bookingSearch(selection)}`}>Proceed to booking <ReservationIcon name="arrow" /></Link>
        </>}
        <div className="mt-2 grid gap-2">
          <Link className={utility} to={'/build-your-trip?' + new URLSearchParams({ destination: trip.destinationIds[0], travelers: selection.travelers, date: selection.departure?.startDate ?? '', days: trip.days })}>Customize trip</Link>
          <button type="button" className={utility} onClick={onSave} aria-pressed={isSaved}><ReservationIcon name={isSaved ? 'check' : 'bookmark'} />{isSaved ? 'Itinerary saved' : 'Save itinerary'}</button>
        </div>
        <ul className="mt-3 grid gap-1.5 border-t border-[#e5edf8] pt-3 text-[.7rem] leading-relaxed text-secondary-700">
          {trip.bookingPolicy.freeCancellationDaysBeforeDeparture > 0 && <li className="flex gap-2"><ReservationIcon name="calendar" />Sample cancellation window: up to {trip.bookingPolicy.freeCancellationDaysBeforeDeparture} days before departure.</li>}
          {selection.travelers > 0 && <li className="flex gap-2"><ReservationIcon name="check" />{trip.bookingPolicy.depositPercent}% sample deposit ({price(deposit)}).</li>}
          <li className="flex gap-2"><ReservationIcon name="shield" />Balance due {trip.bookingPolicy.balanceDueDaysBeforeDeparture} days before departure.</li>
        </ul>
      </section>
      <section className="flex items-center gap-3 rounded-xl bg-[#d2e4fb] px-4 py-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-primary-800"><ReservationIcon name="headset" className="size-5" /></span>
        <div>
          <p className="text-[.61rem] font-medium tracking-wide text-secondary-600 uppercase">Questions about this expedition?</p>
          <h2 className="text-sm font-semibold leading-tight">Speak with {trip.id === '1' ? 'our Amalfi specialist' : 'a travel specialist'}</h2>
          <a href="tel:+18005926337" className="mt-0.5 inline-block text-xs font-medium text-primary-800 hover:underline">+1 (800) 592–6337</a>
        </div>
      </section>
    </aside>
  )
}
