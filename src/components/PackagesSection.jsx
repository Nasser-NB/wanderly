import { Link } from 'react-router'
import { formatPackagePrice } from '../packageApi'
import usePackages from '../usePackages'

export default function PopularPackages() {
  const catalog = usePackages()
  const homePackages = catalog?.data?.slice(0, 3) ?? []

  return (
    <section className="packages-section" aria-labelledby="packages-title">
      <div className="home-container home-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Complete itineraries</p>
            <h2 id="packages-title">Popular Travel Packages</h2>
            <p>
              Seamless vacations fully planned from touch-down to departure.
              Every detail
              <br className="desktop-break" /> orchestrated by private
              pathfinders.
            </p>
          </div>
          <Link
            to="/packages"
            className="text-link"
          >
            View all travel packages{' '}
            <svg
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <use href="/icons.svg#arrow" />
            </svg>
          </Link>
        </div>
        {!catalog && <p role="status">Loading travel packages…</p>}
        {catalog?.error && <p role="alert">{catalog.error}</p>}
        {catalog?.data?.length === 0 && <p role="status">No travel packages are available yet.</p>}
        <div className="package-grid">
          {homePackages.map((trip) => (
            <article className="package-card" key={trip.id}>
              <div className="package-photo">
                <img src={trip.image} alt={trip.alt} loading="lazy" />
                <span className="photo-badge">
                  {trip.days} Days / {trip.nights} Nights
                </span>
                <span className="rating photo-rating">
                  <b>★</b> {trip.rating}
                </span>
              </div>
              <div className="package-body">
                <p className="eyebrow">{trip.region}</p>
                <h3>{trip.name}</h3>
                <p className="package-description">{trip.description}</p>
                <div className="package-perks">
                  {trip.perks.map(([icon, label]) => (
                    <span key={label}>
                      <svg
                        width="19"
                        height="19"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <use href={'/icons.svg#' + icon} />
                      </svg>
                      {label}
                    </span>
                  ))}
                </div>
                <div className="card-bottom">
                  <div>
                    <span className="price-caption">All-inclusive from</span>
                    <strong>{formatPackagePrice(trip.price, trip.currency)}</strong>
                  </div>
                  <Link
                    className="home-button"
                    to={`/packages/${trip.id}`}
                  >
                    View Details
                  </Link>
                </div>
              </div>
            
            </article>
            
          ))}
        </div>
      </div>
    </section>
  )
}
