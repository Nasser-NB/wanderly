import { today } from '../tripPlan'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'

export default function HeroSection() {
  const navigate = useNavigate()
  const [destination, setDestination] = useState('')
  const [date, setDate] = useState('')
  const [travelers, setTravelers] = useState('2')

  function search(event) {
    event.preventDefault()
    const params = new URLSearchParams({ q: destination.trim(), travelers })
    if (date) params.set('departure', date)
    navigate(`/destinations?${params}`)
  }

  return (
    <section className="home-hero">
      <img
        className="hero-photo"
        src="/images/patagonia.jpg"
        alt="Snow-covered mountains and a glacial lake in Patagonia"
        fetchPriority="high"
      />
      <div className="home-container hero-content">
        <span className="hero-tag">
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
            <use href="/icons.svg#sparkles" />
          </svg>{' '}
          Curated Luxury Expeditions
        </span>
        <h1>
          Your Next Adventure
          <br />
          Starts Here.
        </h1>
        <p>
          Curated journeys, bespoke itineraries, and unforgettable travel
          experiences
          <br className="desktop-break" /> crafted by world-class travel
          specialists.
        </p>
        <form className="journey-search" onSubmit={search}>
          <label className="search-field destination-field">
            <svg
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <use href="/icons.svg#pin" />
            </svg>
            <span>
              <span className="field-caption">Where to?</span>
              <input
                aria-label="Where to?"
                value={destination}
                onChange={(event) => setDestination(event.target.value)}
                placeholder="Kyoto, Amalfi Coast, Patagonia…"
              />
            </span>
          </label>
          <label className="search-field">
            <svg
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <use href="/icons.svg#calendar" />
            </svg>
            <span>
              <span className="field-caption">Departure</span>
              <input
                aria-label="Departure date"
                type="date"
                min={today()}
                value={date}
                onChange={(event) => setDate(event.target.value)}
              />
            </span>
          </label>
          <label className="search-field">
            <svg
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <use href="/icons.svg#users" />
            </svg>
            <span>
              <span className="field-caption">Travelers</span>
              <select
                aria-label="Travelers"
                value={travelers}
                onChange={(event) => setTravelers(event.target.value)}
              >
                {[1, 2, 3, 4, 5, 6].map((number) => (
                  <option value={number} key={number}>
                    {number} {number === 1 ? 'Traveler' : 'Travelers'}
                  </option>
                ))}
              </select>
            </span>
          </label>
          <button className="home-button" type="submit">
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <use href="/icons.svg#search" />
            </svg>{' '}
            Search Journeys
          </button>
        </form>
        <div className="popular-searches">
          <span>Popular searches:</span>
          {[
            ['Italian Coastline', 'Italy'],
            ['Japanese Ryokans', 'Japan'],
            ['Nordic Fjords', 'Iceland'],
            ['Swiss Rail Express', 'Switzerland'],
          ].map(([label, query]) => (
            <Link key={label} to={`/destinations?q=${query}`}>
              {label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
