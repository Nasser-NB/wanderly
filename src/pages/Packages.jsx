import { useState } from 'react'
import { Link, Navigate, useLocation, useSearchParams } from 'react-router'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PackageFilters from '../components/PackageFilters'
import PackageCard from '../components/PackageCard'
import PackageBenefits from '../components/PackageBenefits'
import { defaultPackageFilters, filterPackages } from '../packageFilters'
import usePackages from '../usePackages'
import useSavedPackages from '../useSavedPackages'
import '../Packages.css'

const pageSize = 6
const sortOptions = [
  ['recommended', 'Recommended'],
  ['rating', 'Highest rated'],
  ['price-asc', 'Price: Low to high'],
  ['price-desc', 'Price: High to low'],
  ['duration', 'Shortest trip'],
]
const layouts = [
  ['grid', 'Grid view', 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'],
  ['list', 'List view', 'M3 4h18v6H3zM3 14h18v6H3z'],
]

function CatalogResults({ filtered, page, view, filters, saved, toggleSaved, update, catalogPath }) {
  const pageCount = Math.ceil(filtered.length / pageSize)
  const first = (page - 1) * pageSize
  function changePage(next) {
    update({ page: next })
    document.getElementById('exp-results').scrollIntoView({ block: 'start' })
  }
  return (
    <>
      <div className="exp-results-bar">
        <p role="status"><span className="exp-dot" />Showing {filtered.length} curated expedition {filtered.length === 1 ? 'package' : 'packages'}</p>
        <div className="exp-results-controls">
          <label>Sort: <select value={filters.sort} onChange={event => update({ sort: event.target.value, page: '' })}>{sortOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
          <div className="exp-view" role="group" aria-label="Package layout">
            {layouts.map(([value, label, path]) => <button type="button" key={value} aria-label={label} aria-pressed={view === value} onClick={() => update({ view: value })}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d={path} /></svg></button>)}
          </div>
        </div>
      </div>
      {filtered.length > 0 && <>
        <div className={`exp-grid${view === 'list' ? ' exp-list' : ''}`}>
          {filtered.slice(first, first + pageSize).map(trip => <PackageCard key={trip.id} trip={trip} saved={saved.includes(trip.id)} onSave={() => toggleSaved(trip.id)} catalogPath={catalogPath} />)}
        </div>
        <div className="exp-pagination">
          <p>Showing {first + 1}–{Math.min(first + pageSize, filtered.length)} of {filtered.length} expedition packages</p>
          {pageCount > 1 && <nav aria-label="Package pages">
            <button type="button" disabled={page === 1} aria-label="Previous page" onClick={() => changePage(page - 1)}>‹</button>
            {Array.from({ length: pageCount }, (_, index) => index + 1).map(number => <button type="button" key={number} aria-label={`Page ${number}`} aria-current={page === number ? 'page' : undefined} onClick={() => changePage(number)}>{number}</button>)}
            <button type="button" disabled={page === pageCount} aria-label="Next page" onClick={() => changePage(page + 1)}>›</button>
          </nav>}
        </div>
      </>}
    </>
  )
}

export default function Packages() {
  const [searchParams, setSearchParams] = useSearchParams()
  const location = useLocation()
  const [attempt, setAttempt] = useState(0)
  const catalog = usePackages(undefined, attempt)
  const { saved, toggleSaved } = useSavedPackages()
  const selected = searchParams.get('trip')
  const destination = searchParams.get('destination')
  const filters = Object.fromEntries(Object.entries(defaultPackageFilters).map(([key, value]) => [key, searchParams.get(key) ?? value]))
  const view = searchParams.get('view') === 'list' ? 'list' : 'grid'
  const packages = catalog?.data ?? []
  const scopedPackages = packages.filter(trip => !destination || trip.destinationIds?.map(String).includes(destination))
  const filtered = filterPackages(scopedPackages, filters)
  const page = Math.min(Math.max(Number.parseInt(searchParams.get('page'), 10) || 1, 1), Math.max(1, Math.ceil(filtered.length / pageSize)))

  function update(values) {
    const next = new URLSearchParams(searchParams)
    for (const [key, value] of Object.entries(values)) {
      if (!value || value === defaultPackageFilters[key]) next.delete(key)
      else next.set(key, value)
    }
    setSearchParams(next, { replace: true, preventScrollReset: true })
  }

  const reset = () => update({ ...defaultPackageFilters, page: '' })
  if (selected) return <Navigate to={'/packages/' + encodeURIComponent(selected)} replace />

  return (
    <>
      <Header />
      <main className="exp-page">
        <div className="exp-container">
          <nav className="exp-breadcrumb" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">›</span><span aria-current="page">Travel Packages</span></nav>
          <section className="exp-intro" aria-labelledby="exp-title">
            <div><span className="exp-catalog-badge">✧ Seasonal Expedition Catalog</span><h1 id="exp-title"><span className="block">Curated Travel Packages &amp;</span>Expeditions</h1></div>
            <p>Handcrafted, all-inclusive journeys balancing iconic landmarks with hidden gems. Fully managed from touch-down to departure.</p>
          </section>
          {destination && <div className="mb-4 flex flex-wrap items-center gap-2 text-sm"><span>Destination{scopedPackages[0] ? `: ${scopedPackages[0].location}` : ' filter'}</span><button className="text-primary-800 underline" type="button" onClick={() => update({ destination: '', page: '' })}>Clear destination</button></div>}
          {!!scopedPackages.length && <PackageFilters filters={filters} onChange={(key, value) => update({ [key]: value, page: '' })} onReset={reset} styles={[...new Set(scopedPackages.map(trip => trip.style))]} />}
          <section id="exp-results" aria-label="Expedition packages">
            {!catalog && <p className="mt-6" role="status">Loading travel packages…</p>}
            {catalog?.error && <div className="mt-6 rounded-xl bg-white p-4"><p role="alert">{catalog.error}</p><button type="button" className="exp-button mt-3" onClick={() => setAttempt(attempt + 1)}>Try again</button></div>}
            {!!scopedPackages.length && <CatalogResults {...{ filtered, page, view, filters, saved, toggleSaved, update }} catalogPath={location.pathname + location.search} />}
            {catalog?.data && !filtered.length && <div className="exp-empty">
              <h2>No packages match your search</h2>
              {destination ? <Link to="/packages" className="exp-button">Browse all packages</Link> : scopedPackages.length > 0 && <button type="button" className="exp-button" onClick={reset}>Reset filters</button>}
            </div>}
          </section>
          <PackageBenefits />
        </div>
      </main>
      <Footer />
    </>
  )
}
