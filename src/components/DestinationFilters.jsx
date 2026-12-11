const regions = ['All Continents', 'Europe', 'Asia', 'Americas', 'Africa & Middle East', 'Oceania']
const styles = ['All Styles', 'Coastal & Islands', 'Cultural & Historic', 'Adventure & Trekking', 'Luxury Escapes', 'Culinary Journeys']
const durations = ['Any', '5–7 Days', '8–12 Days', '14+ Days']
const money = value => '$' + value.toLocaleString('en-US')

function FilterChoices({ label, options, value, onChange, compact = false }) {
  return (
    <fieldset className="min-w-0">
      <legend className={compact ? 'sr-only' : 'mb-2 font-label text-[10px] uppercase tracking-wide text-secondary'}>{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map(option => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            onClick={() => onChange(option)}
            className={`${compact ? 'rounded-md px-2 py-1 text-[10px]' : 'rounded-full px-3 py-2 text-xs'} transition-colors ${value === option ? 'bg-[#006b83] text-white' : 'bg-[#eaf3ff] text-secondary hover:bg-tertiary-100'}`}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export default function DestinationFilters({ query, filters, maxBudget, onQueryChange, onFilterChange }) {
  const budget = filters.budget ?? maxBudget

  return (
    <section aria-label="Filter destinations" className="my-8 space-y-6 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <label htmlFor="destination-search" className="sr-only">Search destinations</label>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="pointer-events-none absolute left-4 top-3.5 size-4 text-primary-700">
            <circle cx="10" cy="10" r="6" /><path d="m15 15 5 5" />
          </svg>
          <input
            id="destination-search"
            type="search"
            value={query}
            onChange={event => onQueryChange(event.target.value)}
            placeholder="Search by city, country, or region (e.g. Japan, Switzerland, Greece)…"
            className="w-full rounded-xl bg-[#eaf3ff] py-3 pl-11 pr-4 text-sm"
          />
        </div>
        <label className="flex items-center gap-3 text-xs text-secondary">
          Sort By:
          <select value={filters.sort} onChange={event => onFilterChange('sort', event.target.value)} className="min-w-0 flex-1 rounded-xl bg-[#eaf3ff] px-4 py-3 text-sm sm:w-44">
            <option value="recommended">Recommended</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="duration">Shortest Trip</option>
          </select>
        </label>
      </div>
      <FilterChoices label="Continents & Regions" options={regions} value={filters.region} onChange={value => onFilterChange('region', value)} />
      <FilterChoices label="Travel Atmosphere" options={styles} value={filters.style} onChange={value => onFilterChange('style', value)} />
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl bg-[#f6f8ff] p-4">
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="destination-budget" className="font-label text-[10px] uppercase tracking-wide text-secondary">Budget Maximum</label>
            <output htmlFor="destination-budget" className="text-sm font-semibold text-primary-700">{money(budget)}</output>
          </div>
          <input id="destination-budget" type="range" min="0" max={maxBudget} step="50" value={budget} aria-valuetext={money(budget)} onChange={event => onFilterChange('budget', Number(event.target.value))} className="mt-2 w-full accent-[#006b83]" />
          <div className="mt-1 flex justify-between text-xs"><span>$0</span><span>{money(maxBudget)}</span></div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#f6f8ff] p-4">
          <div><p className="font-label text-[10px] uppercase tracking-wide text-secondary">Trip Duration</p><p className="mt-1 text-xs">Flexible expedition schedules</p></div>
          <FilterChoices label="Duration" options={durations} value={filters.duration} onChange={value => onFilterChange('duration', value)} compact />
        </div>
      </div>
    </section>
  )
}
