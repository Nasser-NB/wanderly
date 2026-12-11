import { Link } from 'react-router'
import { packages } from '../packages'

const homePackages = packages.slice(0, 3)

export default function PopularPackages() {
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
                    <strong>${trip.price.toLocaleString('en-US')}</strong>
                  </div>
                  <Link
                    className="home-button"
                    to="/packages"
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
