// This is a public MockAPI URL, not a password or API key.
const destinationsUrl =
  'https://6b1a5f539db001fe3a89621b.mockapi.io/destinations'

// Keep the UI's field names consistent with both the original and current schema.
export function normalizeDestination(destination) {
  return {
    ...destination,
    durationDays: destination.durationdays ?? destination.durationDays,
    reviewCount: destination.reviewcount ?? destination.reviewCount,
    priceCurrency: destination.PriceCurrency ?? destination.priceCurrency,
    priceUnit: destination.PriceUnit ?? destination.priceUnit,
    tagline: destination.tagLine ?? destination.tagline,
    idealDuration: destination.idealduration ?? destination.idealDuration,
    dailyBudget: destination.dailyBudjet ?? destination.dailyBudget,
    languages: destination.Language ?? destination.languages,
    currency: destination.Cuurency ?? destination.currency,
    overview: destination.overView ?? destination.overview,
    experiences: destination.experience ?? destination.experiences,
    packageIds: destination.pakageIds ?? destination.packageIds,
  }
}

export async function getDestinations(signal) {
  const response = await fetch(destinationsUrl, { signal })
  if (!response.ok)
    throw new Error(`Could not load destinations (${response.status}).`)
  const destinations = await response.json()
  if (!Array.isArray(destinations))
    throw new Error('The API did not return a destination list.')
  return destinations.map(normalizeDestination)
}
