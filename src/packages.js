// Sample catalog shared by the homepage and packages page until a packages API is connected.
export const packages = [
  {
    id: '1', name: 'Mediterranean Serenade', region: 'Southern Europe', continent: 'Europe',
    location: 'Amalfi & Capri, Italy', style: 'Romantic & Honeymoon', theme: 'Small Group (Max 10)',
    image: '/images/amalfi.jpg', alt: 'Colorful villages above the Amalfi Coast',
    days: 8, nights: 7, rating: 4.98, reviewCount: 142, price: 3250,
    description: 'Secret coves, terraced vineyards, and effortless coastal tranquility.',
    perks: [['plane', 'Flights Incl.'], ['bed', 'Boutique Villa'], ['shield', 'Private Skipper']],
    highlights: ['Private yacht excursion around Capri and the Faraglioni', 'Sunset Ravello cliffside wine tasting'],
  },
  {
    id: '2', name: 'Alpine Wonders & Glaciers', region: 'Central Alps', continent: 'Europe',
    location: 'Switzerland', style: 'Alpine & Expedition', theme: 'Scenic Rail Focus',
    image: '/images/swiss-rail.jpg', alt: 'Red Swiss train crossing the Landwasser Viaduct',
    days: 10, nights: 9, rating: 4.94, reviewCount: 98, price: 4180,
    description: 'Sublime summits, pristine ice fields, and world-class thermal sanctuaries.',
    perks: [['mountain', 'Panoramic Rail'], ['sparkles', 'Spa Retreat'], ['food', 'Fine Dining']],
    highlights: ['Glacier Express panoramic rail journey through the Alps', 'Guided Matterhorn viewpoints and a Zermatt spa retreat'],
  },
  {
    id: '3', name: 'Temples & Cherry Blossoms', region: 'East Asia', continent: 'Asia',
    location: 'Tokyo, Kyoto & Hakone, Japan', style: 'Cultural Odyssey', theme: 'Seasonal Masterpiece',
    image: '/images/kyoto-temple.jpg', alt: 'Kyoto pagoda framed by cherry blossoms',
    days: 12, nights: 11, rating: 4.99, reviewCount: 210, price: 4890,
    description: 'Sacred rituals, high-speed transit elegance, and private traditional ryokans.',
    perks: [['plane', 'Bullet Train'], ['bed', 'Private Onsen'], ['users', 'Local Master']],
    highlights: ['Traditional tea ceremony with a local host in Uji', 'Guided temple gardens and a restorative Hakone onsen stay'],
  },
  {
    id: '4', name: 'Patagonian Ice & Fjord Trek', region: 'South America', continent: 'Americas',
    location: 'Chile & Argentina', style: 'Alpine & Expedition', theme: 'Active Expedition',
    image: '/images/patagonia.jpg', alt: 'Glacier and turquoise water in Patagonia',
    days: 11, nights: 10, rating: 4.92, reviewCount: 84, price: 3950,
    description: 'Raw end-of-the-world grandeur paired with thoughtfully chosen eco-lodges.',
    perks: [['mountain', 'Guided Trek'], ['leaf', 'Eco-Lodge'], ['users', 'Max 8 Guests']],
    highlights: ['Guided exploration of Grey Glacier and its icy landscapes', 'Torres del Paine trails with an experienced local guide'],
  },
  {
    id: '5', name: 'Serengeti Great Migration Luxury Safari', region: 'East Africa', continent: 'Africa',
    location: 'Tanzania', style: 'Safari & Wildlife', theme: 'Wildlife Safari',
    image: '/images/serengeti.jpg', alt: 'Wildlife on the golden plains of the Serengeti',
    days: 9, nights: 8, rating: 4.97, reviewCount: 120, price: 5600,
    description: 'Front-row views of the savanna from intimate camps and spectacular game drives.',
    perks: [['bed', 'Tented Camp'], ['sparkles', 'Hot Air Balloon'], ['users', 'Private 4x4']],
    highlights: ['Seasonal migration routes explored with an expert safari guide', 'Sunrise balloon experience and a bush breakfast'],
  },
  {
    id: '6', name: 'Cycladic Odyssey: Santorini & Milos', region: 'Mediterranean', continent: 'Europe',
    location: 'Santorini & Milos, Greece', style: 'Coastal & Sailing', theme: 'Island Hopping',
    image: '/images/santorini.jpg', alt: 'Whitewashed buildings overlooking the Santorini caldera',
    days: 8, nights: 7, rating: 4.91, reviewCount: 160, price: 2980,
    description: 'Dramatic lunar sea arches, hidden thermal caves, and quiet whitewashed hilltops.',
    perks: [['plane', 'Catamaran Cruise'], ['bed', 'Caldera Suites'], ['shield', 'Private Transfers']],
    highlights: ['Discover the sea caves of Kleftiko on a boat excursion', 'Volcanic vineyard visit with local Assyrtiko wine tasting'],
  },
  {
    id: '7', name: 'Petra & the Desert Stars', region: 'Middle East', continent: 'Asia',
    location: 'Petra & Wadi Rum, Jordan', style: 'Cultural Odyssey', theme: 'Desert Discovery',
    image: '/images/petra.jpg', alt: 'The rose-colored Treasury at Petra',
    days: 6, nights: 5, rating: 4.9, reviewCount: 76, price: 2450,
    description: 'Ancient carved cities, sweeping sandstone valleys, and nights beneath desert skies.',
    perks: [['users', 'Local Guide'], ['bed', 'Desert Camp'], ['shield', 'Private Transfers']],
    highlights: ['Guided walk through Petra and its Nabataean heritage', 'Wadi Rum jeep excursion and a traditional camp dinner'],
  },
  {
    id: '8', name: 'Costa Rica: Forests & Volcanoes', region: 'Central America', continent: 'Americas',
    location: 'Arenal & Monteverde, Costa Rica', style: 'Safari & Wildlife', theme: 'Nature Immersion',
    image: '/images/arenal.jpg', alt: 'Arenal volcano rising over the Costa Rican landscape',
    days: 7, nights: 6, rating: 4.93, reviewCount: 92, price: 2790,
    description: 'Cloud forest trails, volcanic hot springs, and an extraordinary world of wildlife.',
    perks: [['leaf', 'Eco-Lodge'], ['mountain', 'Forest Trails'], ['users', 'Nature Guide']],
    highlights: ['Monteverde hanging bridges with a naturalist guide', 'Arenal volcano trails and an evening in the hot springs'],
  },
  {
    id: '9', name: 'Seychelles Island Sanctuary', region: 'Indian Ocean', continent: 'Africa',
    location: 'Mahe, Praslin & La Digue, Seychelles', style: 'Coastal & Sailing', theme: 'Island Escape',
    image: '/images/seychelles.jpg', alt: 'Granite boulders and clear water on a Seychelles beach',
    days: 9, nights: 8, rating: 4.96, reviewCount: 108, price: 4650,
    description: 'Granite-framed beaches, gentle island rhythms, and turquoise-water adventures.',
    perks: [['bed', 'Beach Retreat'], ['plane', 'Island Transfers'], ['shield', 'Guided Snorkeling']],
    highlights: ['Explore La Digue by bicycle and unwind at Anse Source d’Argent', 'Praslin forest walk and a guided snorkeling excursion'],
  },
]

export const packageStyles = [...new Set(packages.map(trip => trip.style))]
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
