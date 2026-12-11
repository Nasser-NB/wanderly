export const defaultPackageFilters = { query: '', duration: '', continent: '', budget: '', style: '', sort: 'recommended' }

export function filterPackages(catalog, filters) {
  const query = filters.query.trim().toLowerCase()
  const matches = catalog.filter(trip => {
    const searchable = [trip.name, trip.location, trip.region, trip.style, trip.theme, trip.description].join(' ').toLowerCase()
    return searchable.includes(query)
      && (!filters.style || trip.style === filters.style)
      && (!filters.continent || trip.continent === filters.continent)
      && (!filters.budget || trip.price <= Number(filters.budget))
      && (!filters.duration || (filters.duration === 'short' ? trip.days <= 7 : filters.duration === 'medium' ? trip.days >= 8 && trip.days <= 10 : trip.days >= 11))
  })
  const comparators = {
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating,
    duration: (a, b) => a.days - b.days,
  }
  return comparators[filters.sort] ? matches.sort(comparators[filters.sort]) : matches
}
