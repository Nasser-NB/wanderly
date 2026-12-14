import { useRef, useState } from 'react'
import { Link } from 'react-router'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Icon from '../components/Icon'
import { DestinationPhoto } from '../components/DestinationCard'
import useSavedPackages from '../useSavedPackages'
import usePackages from '../usePackages'
import useDestinations from '../useDestinations'
import { money, planTrip, shareText } from '../tripPlan'

function SavedCard({ item, checked, compare, remove }) {
  const { data, type, url, price, name, days, plan } = item
  const isPackage = type === 'Packages'
  return <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
    <div className="relative aspect-[2/1] bg-surface-container">
      {isPackage ? <img className="size-full object-cover" src={data.image} alt={data.alt} /> :
        <DestinationPhoto className="size-full object-cover" destination={data} />}
      <div className="absolute inset-0 bg-linear-to-t from-secondary-950/65 to-transparent" />
      <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <span className="studio-tag">{plan ? 'Trip draft' : isPackage ? 'Travel package' : data.continent}</span>
          <span className="studio-tag">{data.theme || data.style}</span>
        </div>
        <button type="button" className="studio-round shrink-0 text-red-600 print:hidden" aria-label={'Remove ' + name} onClick={remove}><Icon name="favorite" size={18} filled /></button>
      </div>
      <div className="absolute inset-x-4 bottom-4 flex justify-between">
        <label className="studio-tag cursor-pointer print:hidden"><input type="checkbox" checked={checked} onChange={compare} /> Compare</label>
        <span className="studio-tag"><span className="text-amber-600">★</span>{Number(data.rating).toFixed(2)} ({data.reviewCount})</span>
      </div>
    </div>
    <div className="p-5 sm:p-6">
      <p className="flex flex-wrap justify-between gap-1 text-xs font-medium text-primary-700">
        <span>{days} days / {days - 1} nights</span>
        <span>{plan ? plan.guests + ' travelers' : isPackage ? 'Max ' + data.maxGroupSize + ' travelers' : data.country}</span>
      </p>
      <h2 className="my-3">{name}</h2>
      <p className="line-clamp-2 min-h-11 leading-relaxed">{plan ? [plan.stay.name, plan.theme, plan.startDate || 'Flexible dates'].join(' · ') : data.description}</p>
      <div className="my-4 flex flex-wrap gap-2">
        {(isPackage ? data.perks.map(([, label]) => label) : (plan?.highlights ?? data.experiences).map(item => item.title)).slice(0, 2).map(text => <span key={text} className="studio-tag bg-surface-low!">{text}</span>)}
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-secondary-100/50 pt-4">
        <div className="mr-auto"><p className="studio-kicker">{plan ? 'Draft total' : 'Starting at'}</p>
          <strong className="text-xl">{money(price)}</strong>{!plan && ' / person'}
        </div>
        {isPackage && <Link className="studio-light" to={url}>Details</Link>}
        <Link className="studio-action" to={isPackage ? '/checkout/' + data.id : url}>{plan ? 'Edit Draft' : isPackage ? 'Book Now' : 'Explore Destination'}</Link>
      </div>
    </div>
  </article>
}

export default function Favorites() {
  const destinations = useSavedPackages('wanderly:favorites')
  const packages = useSavedPackages()
  const drafts = useSavedPackages('wanderly:drafts')
  const places = useDestinations()
  const catalog = usePackages()
  const [tab, setTab] = useState('All Saved')
  const [checks, setChecks] = useState([])
  const [notice, setNotice] = useState('')
  const dialog = useRef(null)
  const items = []
  for (const [type, list] of [['Destinations', destinations], ['Packages', packages], ['Drafts', drafts]]) {
    for (const value of list.saved) {
      const params = type === 'Drafts' ? new URLSearchParams(value) : null
      const id = params ? params.get('destination') : value
      const source = type === 'Packages' ? catalog : places
      const data = source?.data?.find(item => String(item.id) === id)
      if (!data) continue
      const plan = params && planTrip(data, params)
      items.push({
        type, data, plan, key: type + value, remove: () => list.toggleSaved(value),
        name: plan ? data.name + ' · Custom trip' : data.name,
        days: plan?.days ?? data.days ?? data.durationDays, price: plan?.total ?? Number(data.price),
        destination: data.destinationIds?.[0] ?? data.id,
        url: plan ? '/build-your-trip?' + plan.query : '/' + type.toLowerCase() + '/' + id,
      })
    }
  }
  const selected = items.filter(item => checks.includes(item.key))
  const picks = [...new Set(selected.map(item => item.destination))]
  const shown = items.filter(item => tab === 'All Saved' || item.type === tab)
  const loading = !places || !catalog
  const count = packages.saved.length + destinations.saved.length + drafts.saved.length

  function clear() {
    if (!window.confirm('Remove all favorites and saved drafts from this device?')) return
    try {
      for (const list of [packages, destinations, drafts]) list.update([])
      setChecks([])
      setTab('All Saved')
      setNotice('')
    } catch { setNotice('Could not clear all saved items. Check your browser settings.') }
  }

  async function share() {
    const text = (selected.length ? selected : shown).map(item => item.name + ' ' + location.origin + item.url).join('\n')
    setNotice(await shareText(text))
  }

  return <>
    <Header />
    <main className="studio">
      <div className="studio-wrap">
        <p className="mb-4 text-xs"><Link to="/">Home</Link> / Favorites</p>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><span className="studio-badge">Personal Collection</span><h1>Your Saved Wanderlust</h1>
            <p className="studio-lead">Compare destinations and packages, or pick up a trip right where you left off.</p>
          </div>
          <div className="flex items-center gap-4 rounded-2xl bg-surface-low p-5">
            <Icon name="account_balance_wallet" className="size-12 rounded-xl bg-primary-700 p-3 text-white" />
            <div><p className="studio-kicker">Collection value</p><strong className="text-2xl">{money(items.reduce((sum, item) => sum + item.price, 0))}</strong> est. total</div>
          </div>
        </div>
        <div className="my-8 flex items-center gap-4 rounded-2xl bg-[#d3e8fc] p-6">
          <Icon name="bookmark" className="text-primary-700" />
          <div><h3>Saved on this device</h3><p className="text-xs">Estimates use the current price for one traveler per saved item and your whole party for each draft.</p></div>
        </div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 print:hidden">
          <div className="flex flex-wrap gap-1">
            {['All Saved', 'Destinations', 'Packages', 'Drafts'].map(name => <button key={name} aria-pressed={tab === name} className="studio-light" onClick={() => setTab(name)}>
              {name} ({items.filter(item => name === 'All Saved' || item.type === name).length})
            </button>)}
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="studio-light" disabled={!shown.length && !selected.length} onClick={share}><Icon name="share" size={16} />Share {selected.length ? 'Selected' : 'Wishlist'}</button>
            <button className="studio-light" disabled={!shown.length} onClick={() => window.print()}>Export PDF</button>
            <button className="px-3 text-xs text-red-700" disabled={!count} onClick={clear}>Clear All</button>
          </div>
        </div>
        <p role="status" className="mb-3">{notice}</p>
        {loading ? <p role="status">Loading collection…</p> : <>
          {(catalog.error || places.error || items.length < count) && <p role="alert" className="mb-4">Some saved trips are unavailable. Try refreshing the page.</p>}
          {!shown.length && <div className="studio-panel text-center"><h2>{count ? 'No items to show in this collection' : 'Your collection is ready for its first trip'}</h2>
            <p className="my-4">Save places with the heart, bookmark packages or design a trip of your own.</p>
            <div className="flex flex-wrap justify-center gap-3"><Link className="studio-action" to="/destinations">Explore destinations</Link>
              <Link className="studio-light" to="/packages">Browse packages</Link>
              <Link className="studio-light" to="/build-your-trip">Build a trip</Link></div>
          </div>}
          <div className="grid gap-6 md:grid-cols-2">
            {shown.map(item => <SavedCard key={item.key} item={item} checked={checks.includes(item.key)}
              remove={() => { item.remove(); setChecks(checks.filter(key => key !== item.key)) }}
              compare={() => setChecks(checks.includes(item.key) ? checks.filter(key => key !== item.key) : [...checks, item.key])} />)}
          </div>
        </>}
        {selected.length > 0 && <div className="sticky bottom-4 z-10 mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-secondary-100 print:hidden">
          <strong>Compare selected ({selected.length})</strong>
          <button className="studio-light" disabled={selected.length < 2} onClick={() => dialog.current.showModal()}>Compare Table</button>
          <Link className="studio-action" to={'/build-your-trip?destination=' + picks[0] + '&picks=' + picks.join(',')}>Build Custom Trip</Link>
        </div>}
        <dialog ref={dialog} className="m-auto w-3xl max-w-[92vw] rounded-2xl bg-white p-6 text-secondary backdrop:bg-secondary/50">
          <div className="mb-4 flex items-center justify-between"><h2>Compare trips</h2><button className="studio-light" onClick={() => dialog.current.close()}>Close</button></div>
          <div className="overflow-x-auto"><table className="w-full text-left text-sm">
            <thead><tr><th>Trip</th><th>Days</th><th>Style</th><th>Per person</th><th>Rating</th></tr></thead>
            <tbody>{selected.map(item => <tr className="border-t border-secondary-100" key={item.key}>
              <td><Link className="underline" to={item.url}>{item.name}</Link></td>
              <td>{item.days}</td><td>{item.plan?.theme || item.data.style || item.data.theme}</td>
              <td>{money(item.price / (item.plan?.guests ?? 1))}</td><td>{item.data.rating}</td>
            </tr>)}</tbody>
          </table></div>
        </dialog>
      </div>
    </main>
    <Footer />
  </>
}
