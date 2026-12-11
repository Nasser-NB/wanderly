// Editorial picks provide a mix of regions and travel styles.
const featuredOrder = ['1', '2', '14', '6', '30', '15', '21']
const styleBadges = {
  'Cultural & Historic': 'Cultural Gem',
  'Coastal & Islands': 'Island Escape',
  'Adventure & Trekking': 'Adventure Pick',
  'Luxury Escapes': 'Luxury Escape',
  'Culinary Journeys': 'Foodie Favorite',
}

export function selectFeaturedDestinations(catalog) {
  const ranked = [...catalog].sort(
    (a, b) => Number(b.rating) - Number(a.rating) ||
      Number(b.reviewCount) - Number(a.reviewCount),
  )
  const highestRating = Number(ranked[0]?.rating)
  const mostReviews = Math.max(0, ...catalog.map(item => Number(item.reviewCount)))
  const picks = [
    ranked[0],
    ...featuredOrder.map(id => catalog.find(item => String(item.id) === id)),
    ...ranked,
  ].filter(Boolean)
  const selected = [...new Map(picks.map(item => [String(item.id), item])).values()]

  return selected.slice(0, 8).map(destination => ({
    ...destination,
    badge: Number(destination.rating) === highestRating
      ? 'Top Rated'
      : Number(destination.reviewCount) === mostReviews && mostReviews > 0
        ? 'Most Reviewed'
        : styleBadges[destination.style] || 'Featured Pick',
  }))
}
