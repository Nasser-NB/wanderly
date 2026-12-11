import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PackageFilters from '../components/PackageFilters'
import PackageCard from '../components/PackageCard'
import PackageBenefits from '../components/PackageBenefits'
import PackagePreview from '../components/PackagePreview'
import { packages, defaultPackageFilters, filterPackages } from '../packages'
import '../Packages.css'

const pageSize = 6
const savedKey = 'wanderly:saved-packages'

export default function Packages() {
  const [filters, setFilters] = useState(defaultPackageFilters)
  const [page, setPage] = useState(1)
  const [view, setView] = useState('grid')
  const [searchParams, setSearchParams] = useSearchParams()
  const selected = packages.find(trip => trip.id === searchParams.get('trip'))
  const [saved, setSaved] = useState(() => {
    try { const value = JSON.parse(localStorage.getItem(savedKey) || '[]'); return Array.isArray(value) ? value : [] } catch { return [] }
  })
  const filtered = filterPackages(packages, filters)
  const pageCount = Math.ceil(filtered.length / pageSize)
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize)

  function changeFilter(key, value) { setFilters(current => ({ ...current, [key]: value })); setPage(1) }
  function resetFilters() { setFilters(defaultPackageFilters); setPage(1) }
  function toggleSaved(id) {
    const next = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id]
    setSaved(next)
    try { localStorage.setItem(savedKey, JSON.stringify(next)) } catch { /* Keep bookmarks available for this session if storage is unavailable. */ }
  }
  function selectTrip(id) {
    setSearchParams(current => { if (id) current.set('trip', id); else current.delete('trip'); return current }, { replace: true })
  }
  function changePage(value) {
    setPage(value)
    document.getElementById('exp-results').scrollIntoView({ block: 'start' })
  }

  return (
    <>
      <Header />
      <main className="exp-page">
        <div className="exp-container">
          <nav className="exp-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">›</span><span>Travel Packages</span></nav>
          <section className="exp-intro" aria-labelledby="exp-title"><div><span className="exp-catalog-badge">✧ Seasonal Expedition Catalog</span><h1 id="exp-title">Curated Travel Packages &amp; Expeditions</h1></div><p>Handcrafted, all-inclusive journeys balancing iconic landmarks with hidden gems. Fully managed from touch-down to departure.</p></section>
          <PackageFilters filters={filters} onChange={changeFilter} onReset={resetFilters} />
          <section id="exp-results" aria-label="Expedition packages">
            <div className="exp-results-bar"><p role="status"><span className="exp-dot" />Showing {filtered.length} curated expedition {filtered.length === 1 ? 'package' : 'packages'}</p><div className="exp-results-controls"><label>Sort: <select value={filters.sort} onChange={event => changeFilter('sort', event.target.value)}><option value="recommended">Recommended</option><option value="rating">Highest rated</option><option value="price-asc">Price: Low to high</option><option value="price-desc">Price: High to low</option><option value="duration">Shortest trip</option></select></label><div className="exp-view" role="group" aria-label="Package layout"><button type="button" aria-label="Grid view" aria-pressed={view === 'grid'} onClick={() => setView('grid')}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" /></svg></button><button type="button" aria-label="List view" aria-pressed={view === 'list'} onClick={() => setView('list')}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M3 4h18v6H3zM3 14h18v6H3z" /></svg></button></div></div></div>
            <div className={`exp-grid${view === 'list' ? ' exp-list' : ''}`}>{visible.map(trip => <PackageCard key={trip.id} trip={trip} saved={saved.includes(trip.id)} onSave={() => toggleSaved(trip.id)} onDetails={() => selectTrip(trip.id)} />)}</div>
            {filtered.length === 0 ? <div className="exp-empty"><h2>No packages match your search</h2><p>Try another destination, a longer trip, or a different budget.</p><button type="button" className="exp-button" onClick={resetFilters}>Reset filters</button></div> : <div className="exp-pagination"><p>Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, filtered.length)} of {filtered.length} expedition packages</p><nav aria-label="Package pages"><button type="button" disabled={page === 1} aria-label="Previous page" onClick={() => changePage(page - 1)}>‹</button>{Array.from({ length: pageCount }, (_, index) => index + 1).map(number => <button type="button" key={number} aria-label={`Page ${number}`} aria-current={page === number ? 'page' : undefined} onClick={() => changePage(number)}>{number}</button>)}<button type="button" disabled={page === pageCount} aria-label="Next page" onClick={() => changePage(page + 1)}>›</button></nav></div>}
          </section>
          <PackageBenefits />
        </div>
      </main>
      <Footer />
      {selected && <PackagePreview key={selected.id} trip={selected} onClose={() => selectTrip(null)} />}
    </>
  )
}
