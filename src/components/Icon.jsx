// Use the same local SVG set as the package and home pages.
const symbols = {
  location_on: 'pin', arrow_forward: 'arrow', favorite: 'heart', bookmark: 'bookmark',
  support_agent: 'headset', tune: 'sliders', calendar_today: 'calendar', date_range: 'calendar',
  calendar_month: 'calendar', event: 'calendar', flight_takeoff: 'plane', navigation: 'plane',
  group: 'users', verified: 'shield', verified_user: 'shield', done: 'check', check_circle: 'check',
  eco: 'leaf', mail: 'mail', alternate_email: 'mail', email: 'mail', auto_awesome: 'sparkles',
  attractions: 'mountain', local_activity: 'sparkles', travel_explore: 'search', bed: 'bed',
}
const paths = {
  home: 'M2 11 12 3l10 8M5 10v11h5v-7h4v7h5V10',
  chevron_right: 'm9 6 6 6-6 6',
  expand_more: 'm6 9 6 6 6-6',
  expand_less: 'm6 15 6-6 6 6',
  star: 'm12 2 3 6.4 7 .9-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-.9Z',
  schedule: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2',
  account_balance_wallet: 'M21 10V7H5a2 2 0 0 1 0-4h13v4M3 5v14a2 2 0 0 0 2 2h16v-5M22 10h-5a3 3 0 0 0 0 6h5ZM17 13h.1',
  payments: 'M2 5h20v14H2ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M5 12h.2M19 12h-.2',
  explore: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M7 17l3-7 7-3-3 7Z',
  map: 'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17',
  share: 'M9 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0M9 10.5l6-4M9 13.5l6 4',
  content_copy: 'M8 8h13v14H8ZM16 5V2H3v15h2',
  file_download: 'M12 2v14m-5-5 5 5 5-5M4 16v5h16v-5',
  print: 'M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v8H6ZM18 11h.5',
  phone: 'M3 3h5l2 5-3 2q2 5 7 7l2-3 5 2v5C11 22 2 13 3 3Z',
  chat: 'M3 3h18v14H9l-6 4ZM8 8h8m-8 4h5',
  checklist: 'm2 6 2 2 4-4m-6 8 2 2 4-4m-6 8 2 2 4-4M12 6h10m-10 6h10m-10 6h10',
  card_travel: 'M3 7h18v14H3ZM9 7V3h6v4m-8 0v14M17 7v14',
  directions_car: 'M3 12l3-7h12l3 7v7H3Zm0 0h18M6 15h1m10 0h1M5 19v2m14-2v2',
  public: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
  photo_camera: 'M2 6h6l1-3h6l1 3h6v15H2ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  smart_display: 'M2 5h20v14H2Zm8 4 5 3-5 3Z',
  tag: 'M5 8h16M3 16h16M10 3 6 21M18 3l-4 18',
  partly_cloudy_day: 'M7 10a5 5 0 1 1 9 1M12 1v1M4 4l1 1m14 0 1-1M6 21a4 4 0 0 1 0-8 6 6 0 0 1 11.5 1A3.5 3.5 0 0 1 18 21Z',
}
const aliases = {
  keyboard_arrow_down: 'expand_more', keyboard_arrow_up: 'expand_less', call: 'phone',
  phone_in_talk: 'phone', directions_bus: 'directions_car', currency_exchange: 'payments',
  forum: 'chat', business_center: 'card_travel', translate: 'public', menu_book: 'map',
  directions_walk: 'explore', badge: 'checklist',
}

export default function Icon({ name, size = 24, filled = false, className = '' }) {
  const path = paths[aliases[name] ?? name]
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      className={'shrink-0 ' + className} fill={filled && !name.startsWith('verified') ? 'currentColor' : 'none'}
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {path ? <path d={path} /> : <use href={'/icons.svg#' + (symbols[name] ?? 'sparkles')} />}
    </svg>
  )
}
