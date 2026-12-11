import { Link } from 'react-router'

const groups = [
  {
    title: 'Quick Links',
    links: [
      ['Destinations', '/destinations'],
      ['Curated Packages', '/packages'],
      ['Custom Itinerary', '/build-your-trip'],
      ['Special Offers', '/offers'],
      ['Travel Guide', '/travel-guide'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About Us', '/about'],
      ['Our Team', '/team'],
      ['Careers', '/careers'],
      ['Press', '/press'],
      ['Sustainability', '/sustainability'],
    ],
  },
  {
    title: 'Support & Legal',
    links: [
      ['Contact Support', '/contact'],
      ['FAQs', '/faq'],
      ['Cancellation Policy', '/cancellation-policy'],
      ['Privacy Policy', '/privacy'],
      ['Terms of Service', '/terms'],
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-[#eaf3ff]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-14">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-heading text-xl font-semibold text-secondary"
              aria-label="Wanderly home"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="size-6 text-primary-700"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z" />
              </svg>
              Wanderly
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7">
              Crafting modern editorial adventures, coastal escapes, and
              unforgettable travel expeditions. Travel curated with clarity,
              passion, and effortless discovery.
            </p>
            <p className="mt-6 font-label text-xs uppercase tracking-wider text-secondary">
              24/7 Concierge Hotline
            </p>
            <a
              href="tel:+18005926337"
              className="mt-2 block text-lg text-secondary hover:underline"
            >
              +1 (800) 592–6337
            </a>
            <a
              href="mailto:support@wanderlytravel.com"
              className="text-sm hover:underline"
            >
              support@wanderlytravel.com
            </a>
          </div>
          {groups.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="text-base font-semibold">{title}</h2>
              <ul className="mt-5 space-y-3">
                {links.map(([label, path]) => (
                  <li key={path}>
                    <Link
                      to={path}
                      onClick={(event) => {
                        if (!['/destinations', '/packages'].includes(path)) event.preventDefault()
                      }}
                      aria-disabled={!['/destinations', '/packages'].includes(path) || undefined}
                      title={
                        !['/destinations', '/packages'].includes(path)
                          ? 'Page not connected yet'
                          : undefined
                      }
                      className="text-sm hover:text-primary-700 hover:underline"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-14 flex flex-col justify-between gap-4 text-xs sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Wanderly Travel Agency, Inc. All rights
            reserved.
          </p>
          <div className="flex gap-3">
            <span className="rounded-full bg-[#dcecff] px-4 py-1.5">
              USD ($)
            </span>
            <span className="rounded-full bg-[#dcecff] px-4 py-1.5">
              English (US)
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
