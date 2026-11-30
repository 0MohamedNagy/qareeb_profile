const paths = {
  back: 'M15 5l-7 7 7 7',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  shift: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18',
  route: 'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4M18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4M8 17h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7',
  flag: 'M6 21V4h11l-2 4 2 4H6',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  cart: 'M3 5h3l2 10h10l2-7H7M9 20h.01M17 20h.01',
  box: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',
  chart: 'M5 20V11M12 20V5M19 20v-6',
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  pill: 'M9 20a5 5 0 0 1-4-8l7-7a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-3 1M9 9l6 6',
  ask: 'M5 5h14v11h-8l-5 4v-4H5zM9 10h6',
  cut: 'M7 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M7 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M9 7l11 11M9 17L20 6',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c1-4 4-6 8-6s7 2 8 6',
  drop: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11',
  list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  pin: 'M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11M12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
}

export default function Glyph({ name }) {
  return (
    <svg className={name === 'back' ? 'px-glyph px-glyph--flip' : 'px-glyph'} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  )
}
