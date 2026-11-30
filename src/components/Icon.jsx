// Generic line icons drawn for this site (24 x 24, stroked). Brand marks are in lib/brands.js.
const paths = {
  plus: 'M12 5v14M5 12h14',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  down: 'M12 5v14M6 13l6 6 6-6',
  up: 'M12 19V5M6 11l6-6 6 6',
  out: 'M7 17 17 7M8 7h9v9',
  close: 'M6 6l12 12M18 6 6 18',
  menu: 'M4 8h16M4 16h16',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19',
  moon: 'M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5',
  pause: 'M9 6v12M15 6v12',
  play: 'M8 6l10 6-10 6z',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c1-4 4-6 8-6s7 2 8 6',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  cap: 'M2 9l10-5 10 5-10 5zM6 11.5V16c3.5 3 8.500 3 12 0v-4.5M22 9v6',
  book: 'M12 6c-2-2-5-2-8-1.5v14c3-.5 6-.5 8 1.500 2-2 5-2 8-1.500v-14C17 4 14 4 12 6zM12 6v14',
  award: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12M8.5 14 7 22l5-3 5 3-1.500-8',
  briefcase: 'M3 8h18v12H3zM8 8V4h8v4M3 13h18',
  building: 'M5 21V3h10v18M15 9h4v12M3 21h18M8 7h4M8 11h4M8 15h4',
  mail: 'M3 5h18v14H3zM3 7l9 7 9-7',
  chat: 'M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5',
  network: 'M9 8a3 3 0 1 0 0-.01M3 20c0-4 3-6 6-6s6 2 6 6M17 6v6M14 9h6',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
  devices: 'M3 5h12v11H3zM7 20h4M9 16v4M17 9h4v11h-4z',
  phone: 'M7 3h10v18H7zM11 18h2',
  code: 'M9 7l-5 5 5 5M15 7l5 5-5 5',
  layers: 'M12 3 3 8l9 5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5',
  state: 'M20 12a8 8 0 0 1-14 5.300M4 12a8 8 0 0 1 14-5.300M18 3v4h-4M6 21v-4h4',
  box: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',
  plug: 'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4',
  swap: 'M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4',
  database: 'M4 6c0-4 16-4 16 0s-16 4-16 0M4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
  bell: 'M6 17V11a6 6 0 0 1 12 0v6l2 1H4zM10 21h4',
  test: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.500 15h9',
  loop: 'M8 8a4 4 0 1 0 0 8c3 0 5-8 8-8a4 4 0 1 1 0 8c-3 0-5-8-8-8',
  store: 'M4 10v10h16V10M3 10l2-6h14l2 6zM10 20v-6h4v6',
  team: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7M2 20c0-4 3-6 7-6s7 2 7 6M16 4.500a3.500 3.500 0 0 1 0 6.500M18 14.500c2.500.8 4 2.500 4 5.500',
  bulb: 'M9 17c0-3-3-4-3-8a6 6 0 0 1 12 0c0 4-3 5-3 8zM9.500 21h5',
  chart: 'M4 4v16h16M8 16v-4M12 16V8M16 16v-6',
  rocket: 'M12 3c4 2 6 6 5 11l-2 3H9l-2-3C6 9 8 5 12 3M12 8v3M7 14l-3 3v3l4-2M17 14l3 3v3l-4-2',
  shield: 'M12 3 4 6v5c0 5 3.500 8.500 8 10 4.500-1.500 8-5 8-10V6zM8.500 12l2.500 2.500 4.500-5',
  truck: 'M2 6h12v10H2zM14 10h4l4 4v2h-8M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M17 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
  heart: 'M12 20C5 15 3 12 3 8.500a4.500 4.500 0 0 1 9-1.500 4.500 4.500 0 0 1 9 1.500c0 3.500-2 6.500-9 11.500',
  leaf: 'M5 19C4 9 10 4 20 4c0 10-5 16-15 15zM5 19l9-9',
  branch: 'M6 7.5v9M6 7.5a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4M6 21a2.2 2.2 0 1 0 0-4.4A2.2 2.2 0 0 0 6 21M18 10a2.2 2.2 0 1 0 0-4.400 2.2 2.2 0 0 0 0 4.400M18 10c0 4-6 4-12 6.500',
  tag: 'M3 4h8l10 10-7 7L4 11zM8 8.500h.01',
  blocks: 'M4 13h7v7H4zM13 13h7v7h-7zM8.5 4h7v7h-7z',
  share: 'M7 12a2.500 2.500 0 1 0-5 0 2.500 2.500 0 0 0 5 0M22 5a2.500 2.500 0 1 0-5 0 2.500 2.500 0 0 0 5 0M22 19a2.500 2.500 0 1 0-5 0 2.500 2.500 0 0 0 5 0M6.800 10.800 17.200 6.200M6.800 13.200l10.400 4.600',
  drop: 'M12 3c4 5 7 8 7 11.500a7 7 0 0 1-14 0C5 11 8 8 12 3zM9 15a3 3 0 0 0 3 3',
  target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 12h.01',
  hexagon: 'M12 3l8 4.500v9L12 21l-8-4.500v-9zM9 9v6M15 9v6M9 12h6',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l4 2',
}

/** `forward` icons point the other way in right-to-left text. */
export default function Icon({ name, className = '' }) {
  const flips = name === 'arrow' || name === 'out'
  return (
    <svg className={`icon ${flips ? 'icon--flip ' : ''}${className}`.trim()} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={paths[name] ?? paths.code} />
    </svg>
  )
}
