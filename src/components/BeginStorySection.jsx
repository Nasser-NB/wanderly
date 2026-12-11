import { Link } from 'react-router'

export default function BeginStorySection() {
  return (
    <section className="closing-cta">
      <div className="home-container">
        <p className="eyebrow">Begin the story</p>
        <h2>Ready to explore the extraordinary?</h2>
        <p>
          Consult with our veteran travel designers today and translate your
          <br className="desktop-break" /> wanderlust into a tailored
          masterpiece.
        </p>
        <div className="cta-actions">
          <span role="link" aria-disabled="true"
            className="home-button cursor-not-allowed opacity-65"
          >
            Build Your Trip
          </span>
          <Link
            to="/packages"
            className="home-button secondary"
          >
            Browse All Packages
          </Link>
        </div>
      </div>
    </section>
  )
}
