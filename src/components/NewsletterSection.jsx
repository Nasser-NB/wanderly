import { useState } from 'react'

export default function NewsletterSection() {
  const [message, setMessage] = useState('')
  function subscribe(event) {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email').trim()
    try {
      localStorage.setItem(
        'wanderly:newsletter',
        JSON.stringify({ email, voucher: 'WANDER150' }),
      )
      setMessage(
        'Your demo voucher is WANDER150. Saved on this device; no email has been sent.',
      )
      event.currentTarget.reset()
    } catch {
      setMessage(
        'We couldn’t save your request on this device. Please try again with local storage enabled.',
      )
    }
  }

  return (
    <div className="home-container newsletter-section">
      <section className="newsletter" aria-labelledby="newsletter-title">
        <div className="newsletter-content">
          <span className="club-tag">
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
              <use href="/icons.svg#mail" />
            </svg>{' '}
            Exclusive Discovery Club
          </span>
          <h2 id="newsletter-title">
            Receive Secret Airfares & Hidden
            <br className="desktop-break" /> Sanctuary Guides
          </h2>
          <p>
            Join our fortnightly dispatch curated by destination
            journalists. Get an instant $150 credit
            <br className="desktop-break" /> voucher automatically toward
            your inaugural reservation.
          </p>
          <form onSubmit={subscribe} className="newsletter-form">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your personal email…"
              required
            />
            <button type="submit" className="home-button">
              Claim $150 Voucher{' '}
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
            </button>
          </form>
          <div className="newsletter-notes">
            <span>
              <svg
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <use href="/icons.svg#lock" />
              </svg>{' '}
              No spam ever
            </span>
            <span>
              <svg
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <use href="/icons.svg#shield" />
              </svg>{' '}
              Unsubscribe in 1 click
            </span>
            <span>Demo offer</span>
          </div>
          {message && (
            <p role="status" className="newsletter-message">
              {message}
            </p>
          )}
        </div>
        <div className="newsletter-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <svg
            width="88"
            height="88"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <use href="/icons.svg#plane" />
          </svg>
        </div>
      </section>
    </div>
  )
}
