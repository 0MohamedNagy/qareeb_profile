const paths = {
  cart: 'M3 4h3l2.2 11h9.6L20.5 7H7M9.5 19.5h.01M17 19.5h.01',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14M20 20l-4-4',
  close: 'M6 6l12 12M18 6L6 18',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
  truck: 'M3 6h11v10H3zM14 9h4l3 4v3h-7M7 18.5a1.8 1.8 0 1 0 0-.01M17 18.5a1.8 1.8 0 1 0 0-.01',
  clock: 'M12 7v5l3.5 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18',
  wallet: 'M4 7h15v12H4zM4 7l11-3v3M15 13h.01',
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  box: 'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',
  orders: 'M7 4h10v17H7zM10 9h4M10 13h4M10 17h2',
  users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M3 20c.5-4 3-6 6-6s5.500 2 6 6M16 5a3 3 0 0 1 0 6M18 14c2 .8 3 3 3.200 6',
  alert: 'M12 4l9 16H3zM12 10v4M12 17h.01',
  lock: 'M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3',
  up: 'M6 15l6-6 6 6',
  down: 'M6 9l6 6 6-6',
  next: 'M5 12h14M13 6l6 6-6 6',
}

const mirrored = new Set(['next', 'truck', 'cart'])

export default function Icon({ name }) {
  return (
    <svg className={mirrored.has(name) ? 'wb-icon wb-icon--flip' : 'wb-icon'} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  )
}
