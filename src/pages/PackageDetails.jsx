import { useRef, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { formatPackagePrice } from '../packageApi'
import usePackages from '../usePackages'
import useSavedPackages from '../useSavedPackages'
import PackageReservation from '../components/PackageReservation'

const card = 'rounded-2xl bg-white p-5 shadow-sm sm:p-6'
const panel = 'rounded-xl bg-[#eaf2fd] p-4'
const heading = 'font-heading text-xl font-semibold tracking-tight'
const badge = 'rounded-full bg-[#e1eefc] px-3 py-1.5 text-xs text-primary-800'
const button = 'rounded-lg bg-[#006b83] px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-primary-800'
const galleryRows = ['sm:grid-rows-1', 'sm:grid-rows-2', 'sm:grid-rows-3']
const gallerySpan = ['sm:row-span-1', 'sm:row-span-2', 'sm:row-span-3']

function Gallery({ photos }) {
  const [active, setActive] = useState(0)
  const dialog = useRef(null)
  const sidePhotos = Math.min(photos.length - 1, 3)
  return (
    <>
      <div className={`grid overflow-hidden rounded-2xl bg-white p-1 ${photos.length > 1 ? `grid-cols-3 gap-1 sm:h-[min(43vw,500px)] sm:grid-cols-[2fr_1fr] ${galleryRows[sidePhotos - 1]}` : ''}`}>
        {photos.slice(0, 4).map(({ image, alt }, index) => (
          <button key={image} type="button" aria-label={`Enlarge photo of ${alt}`} onClick={() => {
            setActive(index)
            dialog.current.showModal()
          }} className={`relative overflow-hidden rounded-lg ${index === 0 ? photos.length > 1 ? `col-span-3 aspect-[1.55] sm:col-span-1 sm:aspect-auto ${gallerySpan[sidePhotos - 1]}` : 'h-[min(54vw,460px)]' : 'aspect-[1.35] sm:aspect-auto'}`}>
            <img src={image} alt={alt} className="size-full object-cover transition-transform hover:scale-105" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label="Package gallery" className="m-auto w-[min(90vw,58rem)] rounded-2xl bg-white p-4 text-secondary backdrop:bg-secondary-950/80">
        <img src={photos[active].image} alt={photos[active].alt} className="max-h-[67dvh] w-full rounded-lg object-contain" />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <span aria-live="polite">{photos[active].alt}</span>
          <div className="flex gap-2">
            {photos.length > 1 && <>
              <button className={badge} type="button" onClick={() => setActive((active + photos.length - 1) % photos.length)}>Previous</button>
              <button className={badge} type="button" onClick={() => setActive((active + 1) % photos.length)}>Next</button>
            </>}
            <button className={button} type="button" onClick={() => dialog.current.close()}>Close</button>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-4 text-xs text-primary-800 underline"><a href="/images/credits.json">Catalog photo credits</a><a href="/images/packages/credits.json">Additional photo credits</a><a href="/images/amalfi-credits.txt">Amalfi photo credits</a></div>
      </dialog>
    </>
  )
}

function RelatedPackages({ ids }) {
  const catalog = usePackages()
  const related = ids.map(id => catalog?.data?.find(item => item.id === String(id))).filter(Boolean)
  if (!related.length) return null

  return (
    <section className="mt-8">
      <h2 className={heading}>More Journeys You May Love</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {related.map(item => (
          <article className="overflow-hidden rounded-xl bg-[#eaf2fd]" key={item.id}>
            <img src={item.image} alt={item.alt} className="aspect-[1.8] w-full object-cover" loading="lazy" />
            <div className="grid gap-2 p-4">
              <p className="text-xs text-primary-800">{item.region} · {item.days} days</p>
              <h3 className="font-semibold">{item.name}</h3>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong>{formatPackagePrice(item.price, item.currency)}</strong>
                <Link to={`/packages/${item.id}`} className={badge}>Explore journey <span aria-hidden="true">→</span></Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function DetailContent({ trip }) {
  const { state } = useLocation()
  const { saved, toggleSaved } = useSavedPackages()
  const [notice, setNotice] = useState('')
  const isSaved = saved.includes(trip.id)
  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setNotice('Package link copied.')
    } catch {
      setNotice(window.location.href)
    }
  }
  return (
    <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-xs">
        <Link to="/" className="hover:underline">Home</Link><span aria-hidden="true">›</span>
        <Link to={state?.catalogPath ?? "/packages"} className="hover:underline">Travel Packages</Link><span aria-hidden="true">›</span>
        <span aria-current="page">{trip.name}</span>
      </nav>
        <div className="ml-auto flex shrink-0 items-center gap-4 text-xs text-secondary-600">
          <button type="button" onClick={share} className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md px-1 transition-colors hover:text-primary-700">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4" /></svg>
            Share Expedition
          </button>
          <button type="button" onClick={() => toggleSaved(trip.id)} aria-pressed={isSaved} className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md px-1 transition-colors hover:text-primary-700 ${isSaved ? 'text-primary-700' : ''}`}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><use href="/icons.svg#heart" /></svg>
            {isSaved ? 'Saved' : 'Save Package'}
          </button>
        </div>
      </div>
      <div className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className={badge}>{trip.location}</span>
        </div>
        {notice && <p role="status" className="mt-2 break-all text-xs text-primary-800">{notice}</p>}
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{trip.name}</h1>
        <p className="mt-2 max-w-2xl text-base">{trip.overview}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className={badge}>{trip.days} days / {trip.nights} nights</span>
          <span className={badge}>Up to {trip.maxGroupSize} guests</span>
          <span className={badge}>{trip.difficulty}</span>
          <span className={badge}><span className="text-amber-700" aria-hidden="true">★</span> {trip.rating.toFixed(2)} ({trip.reviewCount} sample ratings)</span>
        </div>
      </div>
      <Gallery photos={trip.gallery.length ? trip.gallery : [{ image: trip.image, alt: trip.alt }]} />
      <div className="mt-6 grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(290px,1fr)]">
        <PackageReservation trip={trip} isSaved={isSaved} onSave={() => toggleSaved(trip.id)} />
        <div className="grid gap-5 lg:col-start-1 lg:row-start-1">
          <section className={card}>
            <h2 className={heading}>Curated Expedition Highlights</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {trip.highlights.map(({ icon, title, description }) => (
                <article key={title} className={`flex gap-3 ${panel}`}>
                  {icon && <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-primary-700" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><use href={`/icons.svg#${icon}`} /></svg>}
                  <div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm">{description}</p></div>
                </article>
              ))}
            </div>
          </section>
          <section className={card}>
            <h2 className={heading}>Day-by-Day Itinerary</h2>
            <p className="mt-2 text-sm">Meet at {trip.meetingPoint}.</p>
            <div className="mt-4 grid gap-2">
              {trip.itinerary.map(({ day, title, description }) => (
                <details key={day} open={day === 1} className="rounded-xl bg-[#eaf2fd] p-3">
                  <summary className="cursor-pointer text-secondary"><span className="mr-2 text-xs font-semibold text-primary-800">Day {day}</span>{title}</summary>
                  <p className="mt-2 pl-4 text-sm">{description}</p>
                </details>
              ))}
            </div>
          </section>
          <section className={card}>
            <h2 className={heading}>What’s Included in Your Voyage</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[[ 'Included', trip.inclusions ], [ 'Not included', trip.exclusions ]].map(([title, items]) => (
                <div key={title} className={panel}>
                  <h3 className="font-semibold">{title}</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm">{items.map(item => <li key={item}>{item}</li>)}</ul>
                </div>
              ))}
            </div>
          </section>
          <section className={card}>
            <h2 className={heading}>Accommodations & Stays</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {trip.accommodations.map(stay => <article key={stay.name} className={panel}><span className="text-xs text-primary-700">{stay.location}</span><h3 className="mt-1 font-semibold">{stay.name}</h3><p className="mt-1 text-sm">{stay.description}</p></article>)}
            </div>
          </section>
          <section className={card}>
            <h2 className={heading}>Traveler Reviews</h2>
            <div className="mt-4 grid gap-3">
              {trip.reviews.map(review => <figure key={review.id} className={panel}><figcaption className="font-semibold text-secondary">{review.author} <span className="ml-2 text-xs font-normal">{review.rating}/5 · Sample review</span></figcaption><blockquote className="mt-2 text-sm">{review.comment}</blockquote></figure>)}
            </div>
          </section>
        </div>
      </div>
      <RelatedPackages ids={trip.relatedPackageIds} />
    </>
  )
}

export default function PackageDetails() {
  const { id } = useParams()
  const detail = usePackages(id)

  return (
    <>
      <Header />
      <main className="bg-[#f4f7fc] text-sm text-secondary-700">
        <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8 sm:py-9">
          {!detail && <p role="status">Loading package details…</p>}
          {detail?.error && <div className={card}><h1 className={heading}>Package unavailable</h1><p className="mt-2" role="alert">{detail.error}</p><Link to="/packages" className="mt-4 inline-block text-primary-700 underline">Back to travel packages</Link></div>}
          {detail?.data && <DetailContent key={id} trip={detail.data} />}
        </div>
      </main>
      <Footer />
    </>
  )
}
