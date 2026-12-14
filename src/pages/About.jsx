import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Icon from '../components/Icon'

const container = 'mx-auto max-w-7xl px-5 sm:px-8 lg:px-12'
const section = container + ' py-10'
const heading = 'font-heading text-3xl font-bold leading-tight tracking-tight text-secondary-950 lg:text-4xl'
const label = 'mb-2 text-xs font-semibold uppercase tracking-wider text-primary-700'
const action = 'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-4 text-sm font-semibold transition-colors'
const primary = action + ' bg-[#006b83] text-white shadow-md hover:bg-primary-700'
const photo = 'size-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105'

const benefits = [
  ["verified", "B-Corp Certified Travel Partner"],
  ["eco", "100% Carbon Neutral Operations"],
  ["star", "Handcrafted Custom Itineraries"],
  ["support_agent", "24/7 Dedicated Local Concierge"],
]

const statistics = [
  [48000, "+", "Happy Travelers", "Cross-continental wanderers hosted"],
  [30, "", "Countries Explored", "From Svalbard fjords to Atacama dunes"],
  [99.4, "%", "Five-Star Reviews", "Audited reviews and returning guests"],
  [100, "%", "Carbon-Offset Journeys", "Fully neutralized emissions via reforestation"],
]

const values = [
  ["tune", "Uncompromising Craft", "We reject industrial tour schedules. Each itinerary is curated like an editorial volume—calibrated for pace, surprise, circadian rhythm, and unhurried savoring.", "01 • BESPOKE CURATION"],
  ["group", "Local Immersion", "We introduce you to people, not tourist queues. You dine in family courtyard gardens, learn from master storytellers, and honor sacred rituals with dignity.", "02 • DEEP COMMUNION"],
  ["eco", "Environmental Stewardship", "We leave habitats richer than we found them. Beyond carbon offsets, 5% of Wanderly profits directly fund community habitat restoration and marine protected sanctuaries.", "03 • REGENERATIVE TRAVEL"],
  ["star", "Transparent Hospitality", "Zero hidden fees, zero manufactured kickbacks. Complete pricing clarity, honest accommodations reviews, and uninterrupted access to our senior guides.", "04 • INTEGRITY ALWAYS"],
]

const leadership = [
  ["marcus", "Faroe Islands", "Marcus Vance", "Founder & Head Explorer", "Former National Geographic contributor and alpine guide. Marcus launched Wanderly to introduce true solitude and soul back into global travel.", "Expeditions: 60+", "explore"],
  ["elena", "Patagonia", "Dr. Elena Rostova", "Lead Expedition Designer", "Holding a doctorate in Cultural Geography from Oxford, Elena crafts Wanderly's signature multi-sensory routes and rare access itineraries.", "Expeditions: 42+", "map"],
  ["tariq", "Raja Ampat", "Tariq Al-Mansoor", "Director of Sustainable Journeys", "Marine conservationist and pioneer of the Zero-Trace traveler protocol. Tariq ensures every journey actively contributes to local biodiversity.", "Expeditions: 50+", "eco"],
  ["chloe", "Dolomites", "Chloe Chen", "VIP Concierge Lead", "With a background in ultra-luxury private aviation, Chloe oversees our 24/7 guest care and arranges bespoke dining and private transfers seamlessly.", "Expeditions: 38+", "support_agent"],
]

const comparison = [
  ["Group Intimacy & Party Size", "How many companions share your moments", "Max 8 guests or private bespoke parties", "35–50 guests per commercial motorcoach"],
  ["Accommodations Curation", "Where you wake up every morning", "Heritage villas, boutique riads, luxury glamping", "Generic suburban chain hotels & convention hubs"],
  ["Local Cultural Access", "Depth of native immersion", "Private historians, closed-door museum viewings", "Rushed headset tours through souvenir zones"],
  ["Sustainability & Ecology", "Impact on environment and local towns", "Certified 100% offset + 5% profits donated", "Optional greenwash checkbox at extra cost"],
  ["Concierge Availability", "Support when your plans shift", "Dedicated named specialist reachable via WhatsApp 24/7", "Ticketing bots & offshore automated queues"],
]

function Statistics() {
  const [progress, setProgress] = useState(1)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const start = performance.now()
    let frame
    function count(now) {
      const fraction = Math.min(1, (now - start) / 1500)
      setProgress(fraction)
      if (fraction < 1) frame = requestAnimationFrame(count)
    }
    frame = requestAnimationFrame(count)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div className="bg-white">
      <dl className={section + ' grid grid-cols-2 gap-3 text-center sm:gap-6 lg:grid-cols-4'}>
        {statistics.map(([target, suffix, title, description]) => (
          <div key={title} className="flex flex-col rounded-2xl bg-surface-low px-3 py-5 sm:px-4">
            <dt className="mt-2 font-heading text-sm font-semibold text-secondary-950 sm:text-base">{title}</dt>
            <dd className="order-first font-heading text-2xl font-bold tracking-tight text-primary-700 sm:text-4xl">
              {(target * progress).toLocaleString('en-US', { maximumFractionDigits: Number.isInteger(target) ? 0 : 1 })}{suffix}
            </dd>
            <dd className="mt-1 text-xs leading-5 sm:text-[13px]">{description}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function OurStory() {
  return (
    <section id="our-story" className={section + ' grid items-center gap-10 lg:grid-cols-2'}>
      <div>
        <p className={label + ' flex items-center gap-2 before:h-px before:w-8 before:bg-primary-700'}>Genesis & Mission</p>
        <h2 className={heading}>Reimagining Exploration Beyond the Touristic Gaze</h2>
        <p className="mt-5 text-lg leading-relaxed">In the spring of 2014, Wanderly took root from a simple realization: the modern travel industry was manufacturing rushed itineraries that skimmed destinations instead of feeling them. We believed travel should feel closer to quiet poetry—unrushed, culturally reverent, and intimately authentic.</p>
        <p className="mt-4 text-[15px] leading-relaxed">We partner directly with localized historians, indigenous boatmen, generational vintners, and conservation leaders. Our mission is two-fold: to offer you life-defining encounters with nature and culture while ensuring your footprints empower, rather than extract from, host communities.</p>
        <div className="mt-6 grid gap-4">
          <div className="flex gap-3">
            <Icon name="group" className="size-8 rounded-full bg-primary-100 p-2 text-primary-700" />
            <div><h3 className="font-semibold">Direct Native Partnerships</h3><p className="text-sm">82% of all expedition fees circulate directly inside the destination's hyper-local economy.</p></div>
          </div>
          <div className="flex gap-3">
            <Icon name="verified_user" className="size-8 rounded-full bg-surface-container p-2 text-primary-700" />
            <div><h3 className="font-semibold">Unmatched Attention to Detail</h3><p className="text-sm">From boutique cliffside riads to bespoke midnight rail journeys, zero cookie-cutter itineraries.</p></div>
          </div>
        </div>
      </div>
      <div className="relative mx-auto grid max-w-xl grid-cols-12 items-center gap-2 pb-6 sm:gap-3">
        <figure className="col-span-7">
          <div className="group aspect-[4/5] overflow-hidden rounded-2xl shadow-lg">
            <img src="/images/about/kyoto-weaver.jpg" alt="An artisan working at a wooden loom in Kyoto" className={photo} />
          </div>
          <figcaption className="mt-2 rounded-xl bg-[#d8eaff] p-3 pb-7 text-xs sm:p-4 sm:pb-8 sm:text-sm">
            <strong className="mb-1 block text-xs font-semibold uppercase tracking-wide text-primary-700">Kyoto Craft Collective</strong>
            Private studio access with Master Kenji Takahashi, exclusively for Wanderly patrons.
          </figcaption>
        </figure>
        <div className="col-span-5 grid gap-3">
          <div className="group aspect-[3/4] overflow-hidden rounded-2xl shadow-lg">
            <img src="/images/about/fjords.jpg" alt="Norwegian fjords at sunset" className={photo} />
          </div>
          <div className="group aspect-square overflow-hidden rounded-2xl shadow-lg">
            <img src="/images/about/tuscany.jpg" alt="Tea on a terrace overlooking Tuscany" className={photo} />
          </div>
        </div>
        <div className="absolute bottom-0 left-2 flex items-center gap-3 rounded-xl bg-white/95 px-4 py-2 text-xs shadow-xl sm:left-6 sm:text-sm">
          <Icon name="favorite" className="text-primary-700" />
          <p><strong className="block text-secondary">10+ Years of Wonder</strong>Founded in Byron Bay & Zürich</p>
        </div>
      </div>
    </section>
  )
}

function Comparison() {
  return (
    <section id="guide" className="bg-surface-low">
      <div className={section}>
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className={label}>Clarity of Difference</p>
          <h2 className={heading}>The Wanderly Standard</h2>
          <p className="mt-3">Discover why discerning travelers choose our mindful editorial itineraries over commercial tour packages.</p>
        </div>
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="hidden grid-cols-12 gap-3 bg-surface-container p-4 font-semibold text-secondary md:grid">
            <span className="col-span-5">Experience Element</span>
            <span className="col-span-4 flex items-center gap-2 text-primary-700"><Icon name="star" size={17} />Wanderly Approach</span>
            <span className="col-span-3">Conventional Tours</span>
          </div>
          {comparison.map(([topic, detail, approach, other]) => (
            <div key={topic} className="grid items-center gap-3 p-4 text-sm odd:bg-surface-low/50 md:grid-cols-12">
              <div className="md:col-span-5">
                <h3 className="font-semibold">{topic}</h3>
                <p className="text-xs">{detail}</p>
              </div>
              <div className="flex items-start gap-2 md:col-span-4">
                <Icon name="check" size={17} className="mt-0.5 rounded-full border border-primary-700 p-0.5 text-primary-700" />
                <p><strong className="block text-primary-700 md:hidden">Wanderly</strong>{approach}</p>
              </div>
              <div className="flex items-start gap-2 md:col-span-3">
                <span aria-hidden="true" className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border text-xs leading-none">×</span>
                <p><strong className="block md:hidden">Conventional tours</strong>{other}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function About() {
  const { hash } = useLocation()

  return (
    <>
      <Header />
      <main className="bg-surface text-neutral-700">
        <section className="bg-[radial-gradient(ellipse_at_top_right,#143749,transparent_48%),linear-gradient(145deg,#070f17,#142b3b_47%,#060e15)] text-white">
          <div className={container + ' pt-14 pb-10 lg:pt-20'}>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10px] font-medium tracking-wider text-primary-100 uppercase sm:text-xs">
              <Icon name="public" size={16} />Since 2014 • Conscious Editorial Travel
            </p>
            <h1 className="my-4 max-w-4xl text-4xl leading-none font-extrabold tracking-[-0.045em] text-white sm:text-5xl lg:text-[3.5rem]">
              Crafting Meaningful Journeys Across the Globe
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-100">Founded by explorers for travelers seeking genuine wonder, cultural resonance, and elevated, mindful hospitality.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/destinations" className={primary}>Explore Curated Journeys <Icon name="arrow_forward" size={18} /></Link>
              <Link to="#our-story" className={action + ' bg-white/10 hover:bg-white/20'}>Our Origin & Philosophy <Icon name="arrow_forward" size={18} className="rotate-90" /></Link>
            </div>
            <ul className="mt-16 grid grid-cols-2 gap-4 text-xs text-slate-100 sm:text-[13px] lg:grid-cols-4">
              {benefits.map(([icon, description]) => (
                <li key={description} className="flex items-center gap-2"><Icon name={icon} className="text-primary-200" />{description}</li>
              ))}
            </ul>
          </div>
        </section>

        <Statistics />
        <OurStory />

        <section id="travel" className="bg-surface-low">
          <div className={section}>
            <div className="mx-auto mb-8 max-w-2xl text-center">
              <p className={label}>Our North Star</p>
              <h2 className={heading}>Vision and Core Values</h2>
              <p className="mt-3">The non-negotiables that guide every trail we map, every partnership we ink, and every dinner we host.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {values.map(([icon, title, description, caption], index) => (
                <article key={title} className="flex flex-col rounded-2xl bg-white p-6 shadow-sm">
                  <Icon name={icon} className={'mb-4 size-12 rounded-xl p-3 text-primary-800 ' + (index % 2 ? 'bg-surface-container' : 'bg-primary-100')} />
                  <h3 className="text-lg font-semibold leading-snug">{title}</h3>
                  <p className="mt-2 mb-8 text-[15px] leading-relaxed">{description}</p>
                  <p className="mt-auto text-xs font-medium tracking-wide text-primary-700">{caption}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="team" className={section}>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className={label}>Curators & Navigators</p>
              <h2 className={heading}>Meet Our Leadership Team</h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed">A collective of geographers, mountaineers, architectural historians, and hospitality directors who have spent lifetimes exploring the world's most remote corners.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map(([image, place, name, role, bio, count, icon]) => (
              <article key={name} className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={'/images/about/' + image + '.jpg'} alt={name} className={photo} loading="lazy" />
                  <span className="absolute top-3 right-3 flex items-center gap-1 rounded-md bg-white/90 px-2 py-1 text-xs text-secondary">
                    <Icon name="location_on" size={14} />{place}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-lg font-semibold">{name}</h3>
                  <p className="text-xs font-medium text-primary-700">{role}</p>
                  <p className="mt-3 mb-5 text-sm leading-relaxed">{bio}</p>
                  <p className="mt-auto flex items-center justify-between text-xs font-medium text-primary-700">
                    {count} <Icon name={icon} size={18} />
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <Comparison />

        <section className={section}>
          <div className="flex flex-col justify-between gap-6 rounded-3xl bg-linear-to-br from-[#cfe5ff] via-[#cfe5ff] to-[#b6daef] p-6 text-secondary shadow-lg sm:p-10 lg:flex-row lg:items-center">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1 text-xs font-semibold text-primary-700">
                <Icon name="flight_takeoff" size={14} />Your Journey Awaits
              </p>
              <h2 className={heading}>Ready to Discover the World Differently?</h2>
              <p className="mt-3 max-w-2xl text-lg leading-relaxed">Whether it’s traversing the hidden tea estates of Ceylon, watching aurora curtains over Tromsø, or savoring private Aegean vintages, let our expedition designers craft your next great chapter.</p>
            </div>
            <div className="flex shrink-0 flex-col gap-4 sm:items-start lg:items-end">
              <Link to="/destinations" className={primary}>Browse All Destinations <Icon name="travel_explore" size={18} /></Link>
              <Link to="/build-your-trip" className={action + ' bg-white hover:bg-surface-low'}>Build Custom Itinerary <Icon name="tune" size={18} /></Link>
            </div>
          </div>
          {hash === '#booking' && (
            <div id="booking" className="mt-8 rounded-2xl bg-white p-6">
              <h2 className="mb-2 text-xl font-semibold">Booking & Privacy</h2>
              <p>Wanderly simulates reservations. Prices are estimates and no payment is collected. Favorites and drafts are stored in this browser. Use sample information for bookings and contact requests.</p>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  )
}
