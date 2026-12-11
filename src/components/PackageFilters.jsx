import { packageStyles } from '../packages'

export default function PackageFilters({ filters, onChange, onReset }) {
  return (
    <section className="exp-filters" aria-label="Filter travel packages">
      <div className="exp-filter-row">
        <label className="exp-search">
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><use href="/icons.svg#search" /></svg>
          <span className="sr-only">Search packages</span>
          <input type="search" value={filters.query} onChange={event => onChange('query', event.target.value)} placeholder="Search by package name, country, or theme (e.g. Glacier, Amalfi, Safari)…" />
        </label>
        <select aria-label="Trip duration" value={filters.duration} onChange={event => onChange('duration', event.target.value)}>
          <option value="">Duration: All</option><option value="short">Up to 7 days</option><option value="medium">8–10 days</option><option value="long">11+ days</option>
        </select>
        <select aria-label="Region" value={filters.continent} onChange={event => onChange('continent', event.target.value)}>
          <option value="">Worldwide</option>{['Europe', 'Asia', 'Americas', 'Africa'].map(region => <option key={region}>{region}</option>)}
        </select>
        <select aria-label="Maximum package budget" value={filters.budget} onChange={event => onChange('budget', event.target.value)}>
          <option value="">Budget: Any</option><option value="3000">Up to $3,000</option><option value="4000">Up to $4,000</option><option value="5000">Up to $5,000</option>
        </select>
      </div>
      <div className="exp-style-row" role="group" aria-label="Travel style">
        <span>Style:</span>
        {['', ...packageStyles].map(style => <button key={style} type="button" aria-pressed={filters.style === style} onClick={() => onChange('style', style)}>{style || 'All Styles'}</button>)}
        {(filters.query || filters.duration || filters.continent || filters.budget || filters.style) && <button type="button" className="exp-reset" onClick={onReset}>Reset filters</button>}
      </div>
    </section>
  )
}
