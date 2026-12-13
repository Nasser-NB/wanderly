import { Link } from 'react-router'
import { formatPackagePrice } from '../packageApi'

export default function PackageCard({ trip, saved, onSave, catalogPath }) {
  return (
    <article className="exp-card">
      <div className="exp-photo">
        <img src={trip.image} alt={trip.alt} loading="lazy" />
        <span className="exp-region">{trip.region}</span>
        <button className="exp-save" type="button" aria-label={`${saved ? 'Unsave' : 'Save'} ${trip.name}`} aria-pressed={saved} onClick={onSave}>
          <svg width="18" height="18" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><use href="/icons.svg#bookmark" /></svg>
        </button>
        <div className="exp-photo-meta">
          <span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 6v6l4 2" /></svg>{trip.days} Days / {trip.nights} Nights</span>
          <span><svg viewBox="0 0 24 24" aria-hidden="true"><use href="/icons.svg#pin" /></svg>{trip.location}</span>
        </div>
      </div>
      <div className="exp-card-body">
        <div className="exp-rating-row"><span className="exp-rating"><b>★</b> {trip.rating.toFixed(2)} <span>({trip.reviewCount})</span></span><span>{trip.theme}</span></div>
        <h2>{trip.name}</h2>
        <p className="exp-description">{trip.description}</p>
        <div className="exp-perks">{trip.perks.map(([, label]) => <span key={label}>{label}</span>)}</div>
        <ul className="exp-highlights">{trip.highlights.slice(0, 2).map(({ title: highlight }) => <li key={highlight}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></svg>{highlight}</li>)}</ul>
        <div className="exp-card-bottom"><div><strong>{formatPackagePrice(trip.price, trip.currency)}</strong><small>per person / all-inclusive</small></div><Link to={`/packages/${trip.id}`} state={{ catalogPath }} className="exp-button" aria-label={`View details for ${trip.name}`}>View Details <span aria-hidden="true">→</span></Link></div>
      </div>
    </article>
  )
}
