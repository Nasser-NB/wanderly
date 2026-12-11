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
          <a
            href="#"
            onClick={(event) => event.preventDefault()}
            aria-disabled="true"
            title="Page not connected yet"
            className="home-button"
          >
            Build Your Trip
          </a>
          <a
            href="#"
            onClick={(event) => event.preventDefault()}
            aria-disabled="true"
            title="Page not connected yet"
            className="home-button secondary"
          >
            Browse All Packages
          </a>
        </div>
      </div>
    </section>
  )
}
