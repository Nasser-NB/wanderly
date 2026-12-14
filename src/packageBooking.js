const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' })
export const bookingDate = date => dateFormat.format(new Date(date))
export const bookingField = 'mt-1 w-full rounded-lg bg-[#eaf2fd] px-3 py-2.5 text-sm text-secondary'

export function getBookingSelection(trip, params) {
  const departure = trip.departures.find(item => item.id === params.get('departure'))
    ?? trip.departures.find(item => item.availableSpots > 0)
    ?? trip.departures[0]
  const available = Math.max(0, Math.min(departure?.availableSpots ?? 0, trip.maxGroupSize))
  const requested = Number.parseInt(params.get('travelers'), 10)
  const travelers = Math.min(available, Math.max(1, Number.isNaN(requested) ? 2 : requested))
  const room = trip.roomOptions.find(item => item.id === params.get('room')) ?? trip.roomOptions[0]
  return { departure, available, travelers, room }
}

export function bookingSearch({ departure, travelers, room }, extra = {}) {
  return new URLSearchParams({ ...extra, departure: departure?.id ?? '', travelers, room: room?.id ?? '' })
}

export function bookingQuote(trip, selection, selectedExtras = []) {
  const { travelers, room } = selection
  const base = trip.price * travelers
  const roomTotal = trip.lodging ?? (room?.priceAdjustment ?? 0) * travelers
  const upgrades = availableUpgrades(trip, travelers).filter(extra => selectedExtras.includes(extra.id))
  const total = base + roomTotal + (trip.activities ?? 0) + upgrades.reduce((sum, extra) => sum + extra.amount, 0)
  const deposit = Math.round(total * trip.bookingPolicy.depositPercent) / 100
  return { base, roomTotal, upgrades, total, deposit }
}

export function availableUpgrades(trip, travelers) {
  return (trip.bookingPolicy.upgrades ?? []).map(extra => ({
    ...extra,
    amount: extra.price * (extra.priceUnit === 'per booking' ? 1 : travelers),
  }))
}
