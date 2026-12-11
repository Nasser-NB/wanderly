import { useEffect, useRef } from 'react'

export default function PackagePreview({ trip, onClose }) {
  const dialog = useRef(null)
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = previous
    }
  }, [])

  return (
    <dialog ref={dialog} className="exp-dialog" aria-labelledby="exp-preview-title" onCancel={onClose} onClick={event => { if (event.target === dialog.current) onClose() }}>
      <div className="exp-preview">
        <button type="button" className="exp-preview-close" aria-label="Close package details" onClick={onClose}>×</button>
        <img src={trip.image} alt={trip.alt} />
        <div className="exp-preview-body">
          <p className="exp-eyebrow">{trip.region} · {trip.days} days / {trip.nights} nights</p>
          <h2 id="exp-preview-title">{trip.name}</h2><p>{trip.location}</p><p>{trip.description}</p>
          <h3>Journey highlights</h3><ul>{trip.highlights.map(item => <li key={item}>{item}</li>)}</ul>
          <h3>Included experiences & comforts</h3><p>{trip.perks.map(([, label]) => label).join(' · ')}</p>
          <div className="exp-card-bottom"><div><strong>${trip.price.toLocaleString('en-US')}</strong><small>starting price per person</small></div><a className="exp-button" href={`mailto:support@wanderlytravel.com?subject=${encodeURIComponent(`Enquiry: ${trip.name}`)}`}>Enquire About This Trip</a></div>
          <small className="exp-preview-note">Sample itinerary. Confirm availability, inclusions, and final pricing before booking.</small>
        </div>
      </div>
    </dialog>
  )
}
