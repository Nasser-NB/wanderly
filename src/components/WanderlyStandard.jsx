const benefits = [
  [
    'sliders',
    'Handcrafted Itineraries',
    'Never off-the-shelf. Every path is crafted around your travel rhythm, culinary palate, and adventure threshold.',
  ],
  [
    'headset',
    '24/7 Dedicated Concierge',
    'Your personal travel expert stays on standby via direct messaging for table changes, delays, or instant upgrades.',
  ],
  [
    'shield',
    'Flexible Cancellations',
    'Plans evolve. Enjoy flexible options and clear cancellation terms for your chosen itinerary.',
  ],
  [
    'leaf',
    'Ethical & Sustainable',
    'Thoughtful journeys that celebrate local communities, independent guides, and the places we explore.',
  ],
]

export default function WanderlyStandard() {
  return (
    <section
      className="home-container home-section benefits-section"
      aria-labelledby="benefits-title"
    >
      <div className="centered-heading">
        <p className="eyebrow">The Wanderly standard</p>
        <h2 id="benefits-title">Travel Reimagined With Precision</h2>
        <p>
          We remove the friction from international voyages, leaving pure
          immersion and unrestrained discovery.
        </p>
      </div>
      <div className="benefits-grid">
        {benefits.map(([icon, title, description]) => (
          <article className="benefit-card" key={title}>
            <span className="benefit-icon">
              <svg
                width="25"
                height="25"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <use href={'/icons.svg#' + icon} />
              </svg>
            </span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
