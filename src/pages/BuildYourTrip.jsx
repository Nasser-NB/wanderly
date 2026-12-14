import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Icon from '../components/Icon'
import { DestinationPhoto } from '../components/DestinationCard'
import useDestinations from '../useDestinations'
import { money, paces, planTrip, readList, stays, today } from '../tripPlan'

function Heading({ letter, title, children }) {
  return <div className="mb-6 flex items-center gap-3">
    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary-100 font-semibold">{letter}</span>
    <div><h2>{title}</h2><p className="text-sm text-secondary-600">{children}</p></div>
  </div>
}

function Studio({ catalog, initial }) {
  const navigate = useNavigate()
  const [params, setParams] = useState(initial)
  const [notice, setNotice] = useState('')
  const destination = catalog.find(item => item.id === params.get('destination')) ?? catalog[0]
  const trip = planTrip(destination, params)
  const picks = [...new Set([...(initial.get('picks') || '').split(','), initial.get('destination'), '1', '3', '2', '7', '5'])]
    .map(id => catalog.find(item => item.id === id)).filter(Boolean).slice(0, 5)
  if (!picks.includes(destination)) picks[4] = destination

  function change(key, value) {
    const next = new URLSearchParams(trip.query)
    if (key === 'destination') next.delete('extra')
    if (key === 'extra') {
      if (next.has('extra', value)) next.delete('extra', value)
      else next.append('extra', value)
    } else next.set(key, value)
    setParams(next)
    setNotice('')
  }

  function save() {
    try {
      const drafts = readList('wanderly:drafts')
      localStorage.setItem('wanderly:drafts', JSON.stringify([...new Set([trip.query.toString(), ...drafts])]))
      setNotice('Draft saved to Favorites.')
    } catch { setNotice('Allow local storage to save this draft.') }
  }

  function submit(event) {
    event.preventDefault()
    navigate('/itinerary-summary?' + trip.query)
  }

  const charges = [
    ['Base journey × ' + trip.guests, trip.price * trip.guests, '#006b83'],
    ['Lodging · ' + trip.nights + ' nights', trip.lodging, '#42a6c0'],
    ['Experiences × ' + trip.highlights.length, trip.activities, '#9acbff'],
  ]
  return <form className="grid items-start gap-7 lg:grid-cols-[minmax(0,2.1fr)_minmax(305px,1fr)]" onSubmit={submit}>
    <div className="grid min-w-0 gap-7">
      <section id="route" className="studio-panel">
        <Heading letter="A" title="Select Base Destination">Choose a region, then set your dates and party size.</Heading>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {picks.map(item => <button key={item.id} type="button" aria-pressed={destination.id === item.id} onClick={() => change('destination', item.id)} className="studio-choice group">
            <div className="relative overflow-hidden">
              <DestinationPhoto destination={item} className="aspect-[1.42] w-full object-cover transition-transform group-hover:scale-105" />
              <span className="studio-tag absolute top-2 left-2">{item.country}</span>
              {destination.id === item.id && <span className="absolute top-2 right-2 grid size-6 place-items-center rounded-full bg-primary-700 text-white">✓</span>}
            </div>
            <div className="p-3"><h3>{item.name}</h3><p className="mt-2 text-xs">{money(item.price)} / person</p></div>
          </button>)}
          <label className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-primary-300 bg-surface-low p-3 text-center">
            <Icon name="explore" className="text-primary-700" />
            <strong>More regions</strong>
            <select className="w-full rounded-lg bg-white p-2 text-xs" value={destination.id} onChange={event => change('destination', event.target.value)}>
              {catalog.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-5 grid gap-3 text-xs sm:grid-cols-3">
          <label className="studio-field">Trip duration
            <strong>{trip.days} days / {trip.nights} nights</strong>
            <input type="range" min="5" max="21" value={trip.days} onChange={event => change('days', event.target.value)} />
            <span className="flex justify-between"><span>5 days</span><span>21 days</span></span>
          </label>
          <label className="studio-field">Departure date
            <input className="min-w-0 rounded-lg bg-white p-2" type="date" required value={trip.startDate} min={today()} onChange={event => change('date', event.target.value)} />
          </label>
          <div className="studio-field">Party size
            <div className="flex items-center justify-between gap-1">Adults
              <button type="button" className="studio-round" aria-label="Remove a traveler" disabled={trip.guests === 1} onClick={() => change('travelers', trip.guests - 1)}>−</button>
              <strong>{trip.guests}</strong>
              <button type="button" className="studio-round" aria-label="Add a traveler" disabled={trip.guests === 10} onClick={() => change('travelers', trip.guests + 1)}>+</button>
            </div>
          </div>
        </div>
      </section>
      <section id="stay" className="studio-panel">
        <Heading letter="B" title="Accommodation & Luxury Tier">Nightly rates per room, with up to two adults per room.</Heading>
        <div className="grid gap-3 sm:grid-cols-3">
          {stays.map((stay, index) => <button type="button" key={stay.name} onClick={() => change('tier', index + 1)} aria-pressed={trip.tier === index + 1} className="studio-choice flex flex-col gap-3 p-4">
            <span className="flex w-full justify-between"><span className="studio-tag">Tier {index + 1}</span>{trip.tier === index + 1 ? '◉' : '○'}</span>
            <h3>{stay.name}</h3><span className="text-xs leading-relaxed">{stay.description}</span>
            <span className="mt-auto"><strong className="text-lg">{money(stay.rate)}</strong> / night</span>
          </button>)}
        </div>
      </section>
      <section id="experiences" className="studio-panel">
        <Heading letter="C" title="Curated Private Experiences">Choose local activities in {destination.name}. Prices are per person.</Heading>
        <div className="grid gap-3">
          {destination.experiences.map((item, i) => <label key={item.title} className="flex cursor-pointer items-center gap-3 rounded-xl bg-surface-low p-4 has-checked:ring-1 has-checked:ring-primary">
            <input type="checkbox" checked={trip.highlights.includes(item)} onChange={() => change('extra', String(i))} />
            <span className="flex-1"><strong>{item.title}</strong><span className="mt-1 block text-xs">{item.durationHours} hours · {destination.country}</span></span>
            <strong>+{money(item.price)}</strong>
          </label>)}
        </div>
      </section>
      <section className="studio-panel">
        <Heading letter="D" title="Pacing & Concierge Cadence">How full would you like your days to be?</Heading>
        <div className="grid gap-2 sm:grid-cols-3">
          {paces.map((pace, i) => <button type="button" key={pace} className="studio-choice p-4 text-center" onClick={() => change('pace', i + 1)} aria-pressed={trip.pace === i + 1}>
            <strong>{pace}</strong><span className="mt-1 block text-xs">{['More free days', 'Open afternoons', 'Evening tours'][i]}</span>
          </button>)}
        </div>
        <p className="mt-5 flex items-center gap-3 rounded-xl bg-surface-low p-4"><Icon name="directions_car" />Private transfers and luggage assistance included</p>
      </section>
    </div>
    <aside className="grid min-w-0 gap-4 lg:sticky lg:top-5">
      <div className="studio-panel" aria-live="polite">
        <p className="studio-kicker">Live estimate</p>
        <h2>Trip Budget Ledger</h2>
        <div className="my-5 flex items-center gap-3 rounded-xl bg-surface-low p-4"><Icon name="location_on" className="text-primary-700" /><strong>{destination.name}</strong></div>
        <strong className="font-heading text-4xl tracking-tight">{money(trip.total)}</strong> est. total
        <p className="mt-1 text-xs">{money(trip.total / trip.guests)} / person · {trip.guests} {trip.guests === 1 ? 'traveler' : 'travelers'}</p>
        <h3 className="mt-7">Budget composition</h3>
        <div className="mt-3 mb-5 flex h-2 overflow-hidden rounded-full">
          {charges.map(([name, amount, color]) => <div key={name} style={{ backgroundColor: color, flexGrow: amount }} />)}
        </div>
        {charges.map(([name, amount, color]) => <p key={name} className="my-3 flex items-center gap-2 text-xs">
          <span className="size-2 rounded-full" style={{ backgroundColor: color }} />{name}<strong className="ml-auto">{money(amount)}</strong>
        </p>)}
        <p className="my-5 text-xs">Prices include transfers. Final review at checkout.</p>
        <button className="studio-action w-full" type="submit">Continue to Trip Summary →</button>
        <button className="studio-light mt-3 w-full" type="button" onClick={save}>Save Draft to Favorites</button>
        {notice && <p className="mt-2 text-sm" role="status">{notice} <Link className="underline" to="/favorites">View saved</Link></p>}
      </div>
      <Link className="studio-light" to="/contact"><Icon name="support_agent" />Need a specialist’s eye? Contact us</Link>
    </aside>
  </form>
}

export default function BuildYourTrip() {
  const catalog = useDestinations()
  const [params] = useSearchParams()
  return <>
    <Header />
    <main className="studio">
      <div className="studio-wrap">
        <span className="studio-badge">Custom Travel Studio</span>
        <h1>Craft Your Bespoke Journey</h1>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <p className="studio-lead">Design a private itinerary in minutes. Choose a destination, a place to stay and experiences that fit your pace.</p>
          <nav aria-label="Trip sections" className="flex flex-wrap gap-2 text-xs">
            <a href="#route" className="studio-light">1 · Route & Party</a>
            <a href="#stay" className="studio-light">2 · Sanctuary</a>
            <a href="#experiences" className="studio-light">3 · Experiences</a>
          </nav>
        </div>
        {catalog?.data?.length ? <Studio catalog={catalog.data} initial={params} /> :
          <p role="status">{!catalog ? 'Loading destinations…' : catalog.error || 'No destinations available.'}</p>}
      </div>
      <section className="bg-surface-low">
        <div className="studio-wrap text-center">
          <p className="studio-kicker">Plan with confidence</p>
          <h2>Crafted by Curators, Guided by You</h2>
          <div className="mt-8 grid gap-5 text-left md:grid-cols-3">
            {[['map', 'A day-by-day plan', 'Review your route before you book.'], ['payments', 'Transparent pricing', 'See how every choice changes the total.'], ['support_agent', 'Personal guidance', 'Ask our concierge about a route or activity.']].map(([icon, title, text]) =>
              <div key={title} className="studio-panel"><Icon name={icon} className="text-primary-700" /><h3 className="my-3">{title}</h3>{text}</div>)}
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>
}
