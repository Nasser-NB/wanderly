import { bookingDate, bookingField, bookingSearch } from '../packageBooking'

export default function PackageBookingOptions({ trip, selection, onChange, price, compact = false, checkout = false }) {
  const { departure, travelers, available, room } = selection
  function change(key, value) {
    const next = bookingSearch(selection)
    next.set(key, value)
    onChange(next)
  }

  const label = compact ? 'text-[.68rem] font-semibold uppercase tracking-wide text-secondary-700' : 'text-sm font-medium text-secondary'

  return (
    <div className="grid gap-3">
      <div className={compact ? 'grid grid-cols-[minmax(0,1fr)_6.5rem] gap-2' : 'grid gap-4'}>
        <label className={label}>
          Departure
          <select value={departure?.id ?? ''} onChange={event => change('departure', event.target.value)} className={`${bookingField} normal-case`} disabled={!trip.departures.length}>
            {!trip.departures.length && <option value="">No departures listed</option>}
            {trip.departures.map(item => <option key={item.id} disabled={!item.availableSpots || (checkout && item.availableSpots < travelers)} value={item.id}>{bookingDate(item.startDate)}{!compact && ' ' + String.fromCharCode(8211) + ' ' + bookingDate(item.endDate)}{item.availableSpots === 0 ? ' · Sold out' : ' · ' + item.availableSpots + ' spots'}</option>)}
          </select>
        </label>
        <label className={label}>
          Travelers
          <select value={travelers} className={bookingField} onChange={event => change('travelers', event.target.value)} disabled={!available}>
            {!available && <option value="0">Unavailable</option>}
            {Array.from({ length: available }, (_, index) => <option key={index} value={index + 1}>{index + 1}</option>)}
          </select>
        </label>
      </div>
      {trip.roomOptions.length > 0 && (compact ? (
        <fieldset>
          <legend className={`mb-1.5 ${label}`}>Accommodation</legend>
          <div className="grid gap-1.5">
            {trip.roomOptions.map(item => (
              <label key={item.id} className="flex items-center gap-2 rounded-lg bg-[#eaf2fd] px-2.5 py-2 text-xs text-secondary">
                <input type="radio" name="room" value={item.id} checked={room?.id === item.id} onChange={() => change('room', item.id)} className="shrink-0 accent-[#006b83]" />
                <span className="flex-1">{item.name}</span>
                <span className="shrink-0 text-[.68rem] font-medium text-primary-800">{item.priceAdjustment > 0 ? `+${price(item.priceAdjustment)} / guest` : 'Included'}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <label className={label}>
          Accommodation
          <select value={room?.id ?? ''} className={bookingField} onChange={event => change('room', event.target.value)}>
            {trip.roomOptions.map(item => <option key={item.id} value={item.id}>{item.name}{item.priceAdjustment > 0 ? ` (+${price(item.priceAdjustment)} per guest)` : ''}</option>)}
          </select>
        </label>
      ))}
    </div>
  )
}
