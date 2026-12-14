export const money = amount => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount)

export function today() {
  const now = new Date()
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export function addDays(date, days) {
  const day = new Date(date + 'T00:00:00Z')
  day.setUTCDate(day.getUTCDate() + days)
  return day.toISOString().slice(0, 10)
}

export const stays = [
  { name: 'Boutique Heritage & Villas', rate: 280, description: 'Historic rooms and small villas with local character.' },
  { name: '5-Star Iconic Luxury', rate: 520, description: 'Spacious suites with breakfast and personal concierge service.' },
  { name: 'Ultra-Luxe Private Estates', rate: 1100, description: 'A private residence with a dedicated host and chef.' },
]
export const paces = ['Relaxed & Leisurely', 'Balanced Exploration', 'High Adventure']

function numberIn(value, fallback, min, max) {
  return Math.min(max, Math.max(min, parseInt(value, 10) || fallback))
}

// Rebuild a trip from catalog prices. URLs only carry choices, never totals.
export function planTrip(destination, params, custom = true) {
  const guests = numberIn(params.get('travelers'), 2, 1, 10)
  const days = custom ? numberIn(params.get('days'), 8, 5, 21) : Number(destination.durationDays)
  const nights = days - 1
  const tier = numberIn(params.get('tier'), 2, 1, 3)
  const pace = numberIn(params.get('pace'), 2, 1, 3)
  const stay = stays[tier - 1]
  const experiences = destination.experiences ?? []
  const selected = custom ? experiences.filter((_, i) => params.getAll('extra').includes(String(i))) : []
  const date = params.get('date')
  const startDate = /^\d{4}-\d{2}-\d{2}$/.test(date) && date >= today() && Number.isFinite(Date.parse(date)) && addDays(date, 0) === date ? date : ''
  const base = Number(destination.price)
  const lodging = custom ? nights * stay.rate * Math.ceil(guests / 2) : 0
  const activities = selected.reduce((sum, item) => sum + Number(item.price) * guests, 0)
  const total = base * guests + lodging + activities
  const query = new URLSearchParams({ destination: destination.id, travelers: guests })
  if (startDate) query.set('date', startDate)
  if (custom) {
    query.set('days', days)
    query.set('tier', tier)
    query.set('pace', pace)
    for (const item of selected) query.append('extra', experiences.indexOf(item))
  }
  const itinerary = Array.from({ length: days }, (_, i) => {
    const day = i + 1
    if (day === 1) return { day, title: 'Arrival in ' + destination.name, description: 'Meet your driver and settle into your accommodation.' }
    if (day === days) return { day, title: 'Departure', description: 'Check out and transfer for your journey home.' }
    const index = i - 1
    const activity = selected[index]
    if (activity) return { day, title: activity.title, description: activity.description }
    const sights = destination.attractions ?? []
    const sight = sights[(index - selected.length) % sights.length]
    if (!sight || (pace === 1 && i % 2 === 0)) return { day, title: 'Day at leisure', description: 'Choose your own route through ' + destination.name + '.' }
    return { day, title: sight.name, description: sight.description + (pace === 3 ? ' Continue with an evening walking tour.' : ' Explore independently in the afternoon.') }
  })
  return {
    id: 'destination-' + destination.id, destinationIds: [String(destination.id)], flexible: true, custom,
    name: destination.name + (custom ? '' : ' Standard Trip'), location: destination.country,
    theme: paces[pace - 1], region: destination.region, image: destination.image, alt: destination.name,
    rating: Number(destination.rating), reviewCount: destination.reviewCount, currency: 'USD',
    price: base, days, nights, guests, query, tier, pace, stay, startDate, activities, lodging, total,
    highlights: selected, itinerary, maxGroupSize: 10,
    roomOptions: [{ name: custom ? stay.name : 'Standard room', id: 'standard' }],
    accommodations: [{ ...stay, image: destination.image, location: destination.name }],
    inclusions: ['Private transfers', paces[pace - 1], ...selected.map(item => item.title)],
    perks: [], bookingPolicy: { depositPercent: 0, balanceDueDaysBeforeDeparture: 0 },
    departures: [{ id: 'flexible', startDate, endDate: startDate ? addDays(startDate, nights) : '', availableSpots: 10 }],
  }
}

export function readList(key) {
  try {
    const list = JSON.parse(localStorage.getItem(key))
    return Array.isArray(list) ? list.map(String) : []
  } catch { return [] }
}

export async function shareText(text) {
  try {
    if (navigator.share) await navigator.share({ text })
    else {
      await navigator.clipboard.writeText(text)
      return 'Copied to clipboard.'
    }
  } catch (error) {
    if (error.name !== 'AbortError') window.prompt('Copy to share', text)
  }
  return ''
}
