import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { getDestinations } from '../api'
import { DestinationPhoto } from './DestinationCard'
import { selectFeaturedDestinations } from '../featuredDestinations'

const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)

export default function FeaturedDestinations() {
  const [destinations, setDestinations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [offset, setOffset] = useState(0)
  const swipeStart = useRef(null)
  const [attempt, setAttempt] = useState(0)
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem('wanderly:favorites') || '[]',
      )
      return Array.isArray(saved) ? saved : []
    } catch {
      return []
    }
  })
  const [saveMessage, setSaveMessage] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    getDestinations(controller.signal)
      .then((data) => {
        if (!Array.isArray(data))
          throw new Error('Unexpected response from the destination catalog.')
        setDestinations(selectFeaturedDestinations(data))
        setOffset(0)
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [attempt])

  function toggleFavorite(destination) {
    const id = String(destination.id)
    const next = favorites.includes(id)
      ? favorites.filter((item) => item !== id)
      : [...favorites, id]
    try {
      localStorage.setItem('wanderly:favorites', JSON.stringify(next))
      setFavorites(next)
      setSaveMessage(
        `${destination.name} ${next.includes(id) ? 'saved to' : 'removed from'} favorites.`,
      )
    } catch {
      setSaveMessage(
        'Your browser could not save this favorite. Please allow local storage.',
      )
    }
  }

  const pages = Array.from(
    { length: Math.ceil(destinations.length / 4) },
    (_, index) => destinations.slice(index * 4, index * 4 + 4),
  )
  function move(direction) {
    setOffset((current) =>
      Math.max(0, Math.min((pages.length - 1) * 4, current + direction * 4)),
    )
  }
  return (
    <section
      className="home-container home-section"
      aria-labelledby="featured-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">Wanderly’s selection</p>
          <h2 id="featured-title">Featured Destinations</h2>
          <p>
            Hand-vetted locations offering untouched natural beauty, authentic
            cultural
            <br className="desktop-break" /> encounters, and supreme
            tranquility.
          </p>
        </div>
        <div className="carousel-controls">
          <button
            type="button"
            aria-label="Previous destinations"
            disabled={loading || Boolean(error) || offset === 0}
            onClick={() => move(-1)}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next destinations"
            disabled={
              loading || Boolean(error) || offset + 4 >= destinations.length
            }
            onClick={() => move(1)}
          >
            ›
          </button>
        </div>
      </div>
      {loading ? (
        <div role="status" className="featured-loading">
          Finding your next adventure…
        </div>
      ) : error ? (
        <div role="alert" className="home-notice">
          We couldn’t load the destinations.{' '}
          <button
            type="button"
            onClick={() => {
              setError('')
              setLoading(true)
              setAttempt(attempt + 1)
            }}
          >
            Try again
          </button>
        </div>
      ) : destinations.length === 0 ? (
        <p className="home-notice">
          New destinations are on their way.{' '}
          <Link to="/destinations">Browse the catalog</Link>
        </p>
      ) : (
        <div
          className="featured-viewport"
          role="region"
          aria-roledescription="carousel"
          aria-label="Destination collection"
          tabIndex={0}
          onKeyDown={(event) => {
            if (
              event.target === event.currentTarget &&
              ['ArrowLeft', 'ArrowRight'].includes(event.key)
            ) {
              event.preventDefault()
              move(event.key === 'ArrowRight' ? 1 : -1)
            }
          }}
          onTouchStart={(event) => {
            swipeStart.current = {
              x: event.touches[0].clientX,
              y: event.touches[0].clientY,
            }
          }}
          onTouchEnd={(event) => {
            if (!swipeStart.current) return
            const x = event.changedTouches[0].clientX - swipeStart.current.x
            const y = event.changedTouches[0].clientY - swipeStart.current.y
            if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y))
              move(x < 0 ? 1 : -1)
            swipeStart.current = null
          }}
        >
          <div
            className="featured-track"
            style={{ transform: `translateX(-${(offset / 4) * 100}%)` }}
          >
            {pages.map((destinationsPage, pageIndex) => (
              <div
                className="featured-grid featured-page"
                key={pageIndex}
                inert={pageIndex !== offset / 4}
                aria-hidden={pageIndex !== offset / 4}
              >
                {destinationsPage.map((destination) => (
                  <article className="featured-card" key={destination.id}>
                    <div className="featured-photo">
                      <DestinationPhoto
                        destination={destination}
                        loading="eager"
                      />
                      <span className="photo-badge">
                        {destination.badge}
                      </span>
                      <button
                        type="button"
                        className={`favorite-button ${favorites.includes(String(destination.id)) ? 'is-saved' : ''}`}
                        aria-label={`${favorites.includes(String(destination.id)) ? 'Remove' : 'Save'} ${destination.name} ${favorites.includes(String(destination.id)) ? 'from' : 'to'} favorites`}
                        aria-pressed={favorites.includes(
                          String(destination.id),
                        )}
                        onClick={() => toggleFavorite(destination)}
                      >
                        <svg
                          width="18"
                          height="18"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <use href="/icons.svg#heart" />
                        </svg>
                      </button>
                    </div>
                    <div className="featured-body">
                      <div className="card-meta">
                        <span>
                          {destination.country}, {destination.continent}
                        </span>
                        <span className="rating">
                          <b>★</b> {destination.rating}{' '}
                          <span>({destination.reviewCount})</span>
                        </span>
                      </div>
                      <h3>{destination.name}</h3>
                      <div className="card-bottom">
                        <div>
                          <span className="price-caption">Starting from</span>
                          <strong>{formatPrice(destination.price)}</strong>
                          <span className="price-unit"> / person</span>
                        </div>
                        <a
                          href="#"
                          onClick={(event) => event.preventDefault()}
                          aria-disabled="true"
                          title="Page not connected yet"
                          className="home-button small"
                          aria-label={`Explore ${destination.name}`}
                        >
                          Explore{' '}
                          <svg
                            width="13"
                            height="13"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <use href="/icons.svg#arrow" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
      {!loading && !error && destinations.length > 0 && (
        <p role="status" className="mt-4 text-xs text-neutral-500">
          Showing {offset + 1}–{Math.min(offset + 4, destinations.length)} of{' '}
          {destinations.length} destinations
        </p>
      )}
      <span className="sr-only" role="status">
        {saveMessage}
      </span>
    </section>
  )
}
