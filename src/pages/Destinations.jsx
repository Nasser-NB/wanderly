import Header from '../components/Header'
import Footer from '../components/Footer'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import DestinationCard from '../components/DestinationCard'
import { getDestinations } from '../api'
import DestinationFilters from '../components/DestinationFilters'
import CustomTravelSection from '../components/CustomTravelSection'
import { defaultFilters, filterDestinations, catalogScore } from '../destinationFilters'

const pageSize = 8

export default function Destinations() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [destinations, setDestinations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState(defaultFilters)
  const [favorites, setFavorites] = useState(() => {
    try { const value = JSON.parse(localStorage.getItem('wanderly:favorites') || '[]'); return Array.isArray(value) ? value.map(String) : [] } catch { return [] }
  })
  function toggleFavorite(id) {
    const next = favorites.includes(id) ? favorites.filter(value => value !== id) : [...favorites, id]
    setFavorites(next)
    try { localStorage.setItem('wanderly:favorites', JSON.stringify(next)) } catch { /* Keep this session's selection when storage is unavailable. */ }
  }
  const preferences = new URLSearchParams()
  for (const key of ['departure', 'travelers']) {
    if (searchParams.has(key)) preferences.set(key, searchParams.get(key))
  }
  const query = searchParams.get('q') || ''
  function setQuery(value) {
    setPage(1)
    setSearchParams(
      (params) => {
        params.set('q', value)
        return params
      },
      { replace: true },
    )
  }
  const [page, setPage] = useState(1)

  function changeFilter(key, value) {
    setFilters(current => ({ ...current, [key]: value }))
    setPage(1)
  }

  function resetFilters() {
    setFilters(defaultFilters)
    setQuery('')
  }

  // Fetch once when the page opens. Cancel the request when it closes.
  useEffect(() => {
    const controller = new AbortController()
    getDestinations(controller.signal)
      .then((data) => {
        if (!Array.isArray(data))
          throw new Error('The API did not return a destination list.')
        setDestinations(data)
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [])

  const filtered = filterDestinations(destinations, query, filters)
  const pageCount = Math.ceil(filtered.length / pageSize)
  const currentPage = Math.min(page, Math.max(1, pageCount))
  const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize)
  const maxBudget = Math.max(5000, ...destinations.map(destination => Math.ceil(Number(destination.price) / 1000) * 1000))
  const score = catalogScore(destinations)

  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="inline-flex rounded-full bg-[#dcecff] px-3 py-1 font-label text-[10px] uppercase tracking-wider text-primary-800">Worldwide Catalog</p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Explore Extraordinary Destinations</h1>
              <p className="mt-3 max-w-2xl leading-7">From sun-drenched coastal villages to snow-capped mountain peaks, discover where your curiosity leads with Wanderly's editorially vetted expeditions.</p>
            </div>
            <dl className="flex shrink-0 gap-6 rounded-2xl border border-secondary-100/40 bg-white p-5 text-secondary">
              <div>
                <dt className="font-label text-[10px] uppercase">Verified Curations</dt>
                <dd className="mt-1"><strong className="text-xl">{loading || error ? '—' : destinations.length}</strong> <span className="text-xs">destinations</span></dd>
              </div>
              <div className="border-l border-secondary-100/60 pl-6">
                <dt className="font-label text-[10px] uppercase">Global Score</dt>
                <dd className="mt-1" title="Average destination rating across the full catalog"><span aria-hidden="true" className="text-amber-500">★ </span><strong>{loading || error ? '—' : score ?? '—'}</strong> / 5.0</dd>
              </div>
            </dl>
          </div>
          <DestinationFilters query={query} filters={filters} maxBudget={maxBudget} onQueryChange={setQuery} onFilterChange={changeFilter} />
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p role="status" className="text-sm">
              {!loading && !error && <><span aria-hidden="true" className="mr-2 inline-block size-1.5 rounded-full bg-[#006b83]" />Showing {visible.length} of {filtered.length} destinations</>}
            </p>
            <button type="button" onClick={resetFilters} className="text-xs text-primary-800 hover:underline">↻ Reset filters</button>
          </div>

          {loading ? (
            <p role="status">Loading destinations…</p>
          ) : error ? (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-white p-5"
            >
              <p>We couldn’t load destinations. {error}</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-3 text-primary-700 underline"
              >
                Try again
              </button>
            </div>
          ) : (
            <>
              {filtered.length === 0 ? (
                <p>No destinations found. Try a different search.</p>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  {visible.map((destination) => (
                    <DestinationCard
                      preferences={preferences.toString()}
                      key={destination.id}
                      destination={destination}
                      saved={favorites.includes(String(destination.id))}
                      onSave={() => toggleFavorite(String(destination.id))}
                    />
                  ))}
                </div>
              )}
              {pageCount > 1 && (
                <nav
                  aria-label="Destination pages"
                  className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-5"
                >
                  <p className="text-sm">
                    Showing {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, filtered.length)} of {filtered.length} curated destinations
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" aria-label="Previous page" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} className="size-10 rounded-lg bg-[#eaf3ff] text-secondary disabled:opacity-40">‹</button>
                    {Array.from(
                      { length: pageCount },
                      (_, index) => index + 1,
                    ).map((number) => (
                      <button
                        key={number}
                        type="button"
                        onClick={() => setPage(number)}
                        aria-label={`Page ${number}`}
                        aria-current={currentPage === number ? 'page' : undefined}
                        className={`size-10 rounded-lg text-sm ${currentPage === number ? 'bg-primary-700 text-white' : 'bg-[#eaf3ff] text-secondary hover:bg-tertiary-200'}`}
                      >
                        {number}
                      </button>
                    ))}
                  </div>
                </nav>
              )}
                    <button type="button" aria-label="Next page" disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)} className="size-10 rounded-lg bg-[#eaf3ff] text-secondary disabled:opacity-40">›</button>
            </>
          )}
          <CustomTravelSection />
        </section>
      </main>
      <Footer />
    </>
  )
}
