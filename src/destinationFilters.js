export const defaultFilters = {
  region: 'All Continents',
  style: 'All Styles',
  budget: null,
  duration: 'Any',
  sort: 'recommended',
}

const middleEast = ['Jordan', 'Israel', 'Palestine', 'Lebanon', 'Syria', 'Iraq', 'Iran', 'Saudi Arabia', 'United Arab Emirates', 'Oman', 'Yemen', 'Qatar', 'Bahrain', 'Kuwait']

export function filterDestinations(destinations, query, filters) {
  const search = query.trim().toLowerCase()
  const result = destinations.filter(destination => {
    const days = Number(destination.durationDays)
    const inMiddleEast = middleEast.includes(destination.country)
    const matchesRegion = filters.region === 'All Continents' ||
      (filters.region === 'Africa & Middle East'
        ? destination.continent === 'Africa' || inMiddleEast
        : destination.continent === filters.region && !inMiddleEast)
    const matchesDuration = filters.duration === 'Any' ||
      (filters.duration === '5–7 Days' && days >= 5 && days <= 7) ||
      (filters.duration === '8–12 Days' && days >= 8 && days <= 12) ||
      (filters.duration === '14+ Days' && days >= 14)

    return `${destination.name} ${destination.country} ${destination.continent}`.toLowerCase().includes(search) &&
      matchesRegion && matchesDuration &&
      (filters.style === 'All Styles' || destination.style === filters.style) &&
      (filters.budget === null || Number(destination.price) <= filters.budget)
  })

  const sorts = {
    recommended: (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || Number(b.rating) - Number(a.rating),
    'price-low': (a, b) => Number(a.price) - Number(b.price),
    'price-high': (a, b) => Number(b.price) - Number(a.price),
    rating: (a, b) => Number(b.rating) - Number(a.rating) || Number(b.reviewCount) - Number(a.reviewCount),
    duration: (a, b) => Number(a.durationDays) - Number(b.durationDays),
  }
  return result.sort(sorts[filters.sort] || sorts.recommended)
}

export function catalogScore(destinations) {
  const ratings = destinations.map(destination => Number(destination.rating)).filter(Number.isFinite)
  return ratings.length ? (ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length).toFixed(2) : null
}
