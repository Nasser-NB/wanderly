const benefits = [
  ['food', 'All-Inclusive Clarity', 'See your stay, transport, and included experiences together, with a clear starting price for every journey.'],
  ['headset', 'Dedicated Concierge', 'Plan with a personal point of contact for your itinerary, special requests, and travel arrangements.'],
  ['leaf', 'Thoughtful Travel', 'Explore at a considered pace with local guides, nature-focused experiences, and carefully chosen stays.'],
  ['shield', 'Flexible Planning', 'Discuss dates, room preferences, and cancellation terms with your travel planner before booking.'],
]

export default function PackageBenefits() {
  return (
    <>
      <section className="exp-benefits" aria-labelledby="exp-benefits-title">
        <p className="exp-eyebrow">The Wanderly Standard</p>
        <h2 id="exp-benefits-title">Why Travel with Wanderly Packages?</h2>
        <p className="exp-section-intro">Thoughtfully planned itineraries, local connections, and the freedom to enjoy every moment of your journey.</p>
        <div className="exp-benefit-grid">{benefits.map(([icon, title, description]) => <article key={title}><span className="exp-benefit-icon"><svg width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><use href={`/icons.svg#${icon}`} /></svg></span><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>
      <section className="exp-custom" aria-labelledby="exp-custom-title">
        <span className="exp-studio">✧ Tailor-Made Design Studio</span>
        <h2 id="exp-custom-title">Looking for an itinerary not listed here?</h2>
        <p>Build your own custom trip or collaborate directly with our travel architects.<br />Combine multi-country journeys, private escapes, or intimate celebrations.</p>
        <div className="exp-custom-actions">
          <a className="exp-button" href="mailto:support@wanderlytravel.com?subject=Build%20my%20custom%20trip"><svg aria-hidden="true"><use href="/icons.svg#sliders" /></svg>Build Custom Trip</a>
          <a className="exp-button exp-button-muted" href="mailto:support@wanderlytravel.com?subject=Concierge%20consultation"><svg aria-hidden="true"><use href="/icons.svg#calendar" /></svg>Book Concierge Consultation</a>
        </div>
      </section>
    </>
  )
}
