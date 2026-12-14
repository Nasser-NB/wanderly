import { Link } from 'react-router'

const photos = {
  1: {
    local: '/images/amalfi.jpg',
  },
  2: {
    local: '/images/kyoto.jpg',
  },
  3: {
    local: '/images/zermatt.jpg',
  },
  4: {
    local: '/images/iceland.jpg',
  },
  5: {
    local: '/images/serengeti.jpg',
  },
  6: {
    local: '/images/santorini.jpg',
  },
  7: {
    local: '/images/torres-del-paine.jpg',
  },
  8: {
    local: '/images/bali.jpg',
  },
  9: {
    local: '/images/marrakech.jpg',
  },
  10: {
    local: '/images/milford-sound.jpg',
  },
  11: {
    local: '/images/maldives.jpg',
  },
  12: {
    local: '/images/sacred-valley.jpg',
  },
  13: {
    local: '/images/provence.jpg',
  },
  14: {
    local: '/images/banff.jpg',
  },
  15: { local: '/images/petra.jpg' },
  16: { local: '/images/cappadocia.jpg' },
  17: { local: '/images/barcelona.jpg' },
  18: { local: '/images/lisbon.jpg' },
  19: { local: '/images/bergen.jpg' },
  20: { local: '/images/dubrovnik.jpg' },
  21: { local: '/images/chiang-mai.jpg' },
  22: { local: '/images/ha-long-bay.jpg' },
  23: { local: '/images/cape-town.jpg' },
  24: { local: '/images/giza.jpg' },
  25: { local: '/images/seychelles.jpg' },
  26: { local: '/images/arenal.jpg' },
  27: { local: '/images/oaxaca.jpg' },
  28: { local: '/images/buenos-aires.jpg' },
  29: { local: '/images/great-barrier-reef.jpg' },
  30: { local: '/images/bora-bora.jpg' },
}

export function DestinationPhoto({ destination, ...props }) {
  const photo = photos[String(destination.id)]
  const src = destination.image || photo?.local
  return (
    <img
      {...props}
      src={src}
      alt={destination.name}
      onError={(event) => {
        // Keep the correct destination visible even if the external image host is unavailable.
        if (photo && event.currentTarget.getAttribute('src') !== photo.local)
          event.currentTarget.src = photo.local
      }}
    />
  )
}

const dollars = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export default function DestinationCard({ destination, saved = false, onSave, preferences }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-secondary-100/60 bg-white">
      <div className="relative bg-tertiary-100">
        <DestinationPhoto
          destination={destination}
          loading="lazy"
          className="aspect-[1.34] w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2 py-1 text-xs text-secondary">
          {destination.continent}
        </span>
        {onSave && <button type="button" onClick={onSave} aria-label={`${saved ? 'Unsave' : 'Save'} ${destination.name}`} aria-pressed={saved} className="absolute right-3 top-3 grid size-8 cursor-pointer place-items-center rounded-full bg-white/95 text-secondary hover:bg-tertiary-100"><svg viewBox="0 0 24 24" width="18" height="18" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><use href="/icons.svg#heart" /></svg></button>}
        <div className="absolute inset-x-0 bottom-0 flex justify-between gap-2 bg-linear-to-t from-secondary/95 to-secondary/30 px-3 pb-3 pt-6 text-xs text-white">
          <span>{destination.season}</span>
          <span>
            <span className="text-amber-300" aria-label="Rating">
              ★
            </span>{' '}
            {destination.rating} ({destination.reviewCount})
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="font-label text-[10px] uppercase tracking-wider text-primary-800">
          {destination.country} · {destination.style}
        </p>
        <h2 className="mt-2 text-lg font-semibold">{destination.name}</h2>
        <p className="mt-2 line-clamp-2 text-sm leading-6">{destination.description}</p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-6">
          <div>
            <p className="text-xs">Starting at</p>
            <p>
              <strong className="text-xl text-secondary">
                {dollars.format(destination.price)}
              </strong>{' '}
              <span className="text-xs">/ {destination.durationDays} days</span>
            </p>
          </div>
          <Link
            to={{ pathname: `/destinations/${encodeURIComponent(destination.id)}`, search: preferences }}
            aria-label={`View details for ${destination.name}`}
            className="rounded-lg bg-primary-700 px-3 py-2 text-sm font-semibold text-white hover:bg-primary-800"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  )
}
