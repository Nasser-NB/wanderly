import { Link, useLocation } from 'react-router'

const navigation = [
  ['Home', '/'],
  ['Destinations', '/destinations'],
  ['Travel Packages', '/packages'],
  ['Build Your Trip', '/build-your-trip'],
  ['Favorites', '/favorites'],
  ['About Us', '/about'],
  ['Contact', '/contact'],
]

export default function Header() {
  const { pathname } = useLocation()

  return (
    <header className="border-b border-secondary-100/50 bg-white">
      <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-3 sm:px-8">
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-2 font-heading text-lg font-medium text-secondary"
          aria-label="Wanderly home"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="size-5 text-primary-700"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z" />
          </svg>
          Wanderly
        </Link>
        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className="flex min-w-0 flex-[1_1_28rem] flex-wrap items-center justify-between gap-x-4 gap-y-3 [&>a]:shrink-0"
        >
          {navigation.map(([label, path]) =>
            ['/', '/destinations', '/packages'].includes(path) ? (
              <Link
                key={path}
                to={path}
                aria-current={pathname === path ? 'page' : undefined}
                className={`font-label text-xs leading-4 transition-colors hover:text-primary-700 ${pathname === path ? 'font-semibold text-primary-700' : 'text-secondary'}`}
              >
                {label}
              </Link>
            ) : (
              <Link
                key={path}
                to={path}
                onClick={(event) => event.preventDefault()}
                aria-disabled="true"
                title="Page not connected yet"
                className="font-label text-xs leading-4 text-secondary"
              >
                {label === 'Travel Packages' ? (
                  <>Travel<br />Packages</>
                ) : label === 'Build Your Trip' ? (
                  <>Build Your<br />Trip</>
                ) : label === 'About Us' ? (
                  <>About<br />Us</>
                ) : label}
              </Link>
            ),
          )}
          <Link
            to="/destinations"
            aria-label="Search destinations"
            className="flex size-7 items-center justify-center text-secondary hover:text-primary-700"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="size-4"
              aria-hidden="true"
            >
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 5 5" />
            </svg>
          </Link>
          <Link
            to="/favorites"
            onClick={(event) => event.preventDefault()}
            aria-disabled="true"
            title="Page not connected yet"
            aria-label="Saved trips"
            className="relative flex size-7 items-center justify-center text-secondary hover:text-primary-700"
          >
            <svg
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <use href="/icons.svg#bookmark" />
            </svg>
            <span aria-hidden="true" className="absolute right-0.5 top-0.5 size-1.5 rounded-full bg-primary-700 ring-2 ring-white" />
          </Link>
          <Link
            to="/packages"
            className="whitespace-nowrap rounded-lg bg-[#006b83] px-5 py-2 text-center font-label text-xs font-semibold text-white hover:bg-primary-800"
          >
            Book Now
          </Link>
          <Link
            to="#"
            onClick={(event) => event.preventDefault()}
            aria-disabled="true"
            title="Page not connected yet"
            aria-label="Your account"
            className="flex size-7 items-center justify-center rounded-full bg-[#006b83] text-white hover:bg-primary-800"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="size-4"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="3" />
              <path d="M5 20v-2a7 7 0 0 1 14 0v2H5Z" />
            </svg>
          </Link>
        </nav>
      </div>
    </header>
  )
}
