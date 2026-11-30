// Original drawings and icons of the courier app: the district map, the van and the parcels.

import { MAP } from './deliveryMap.js'

const paths = {
  cash: 'M3 7h18v10H3zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M6.5 12h.01M17.5 12h.01',
  clock: 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18',
  erase: 'M9 6h11v12H9l-6-6zM12 9.5l5 5M17 9.5l-5 5',
  arrive: 'M4 12l16-8-6 17-3-7z',
}

export function Icon({ name }) {
  return (
    <svg className="px-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  )
}

const parcels = {
  bag: (
    <>
      <path d="M14 20h36l3 34a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4z" fill="#e8764a" />
      <path d="M23 26v-9a9 9 0 0 1 18 0v9" fill="none" stroke="#7a2c10" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="22" y="35" width="20" height="13" rx="3" fill="#fff1e6" />
      <path d="M26 40h12M26 44h8" stroke="#7a2c10" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  box: (
    <>
      <path d="M10 22l22-11 22 11v26L32 59 10 48z" fill="#d9a066" />
      <path d="M10 22l22 11 22-11-22-11z" fill="#efc28d" />
      <path d="M32 33v26l22-11V22z" fill="#bd8248" />
      <path d="M20 17l22 11v10l5-2.5v-10L25 14.5z" fill="#fff1d6" />
    </>
  ),
  mail: (
    <>
      <rect x="8" y="16" width="48" height="36" rx="5" fill="#f6e3c5" />
      <path d="M9 19l23 19 23-19" fill="none" stroke="#a8743c" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="32" cy="38" r="7" fill="#b3431b" />
      <path d="M28.5 38l2.5 2.5 4.5-5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  home: (
    <>
      <rect x="9" y="18" width="46" height="40" rx="4" fill="#d9a066" />
      <path d="M9 28h46" stroke="#bd8248" strokeWidth="2" />
      <path d="M27 18h10v22l-5-4-5 4z" fill="#fff1d6" />
      <path d="M16 49h8M16 44v10M13 47l3-3 3 3" stroke="#7a4a1d" strokeWidth="2" fill="none" />
    </>
  ),
}

export function Parcel({ kind }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <ellipse cx="32" cy="59.5" rx="22" ry="2.5" fill="#131a2e" opacity="0.1" />
      {parcels[kind]}
    </svg>
  )
}

/** The district with today's route. `legs` are the paths between stops, in route order. */
export function District({ legs, delivered, next, van }) {
  return (
    <svg viewBox={`0 0 ${MAP.width} ${MAP.height}`} aria-hidden="true" focusable="false" direction="ltr">
      <rect width="244" height="176" fill="#f1e9de" />
      {/* Canal */}
      <path d="M176 176c4-30 30-34 38-56s6-40 30-52v108z" fill="#bfe0ee" />
      {/* Park */}
      <rect x="62" y="12" width="62" height="42" rx="8" fill="#c8e4c0" />
      <g fill="#8fc486"><circle cx="76" cy="26" r="7" /><circle cx="96" cy="40" r="8" /><circle cx="112" cy="23" r="6" /></g>
      {/* Buildings */}
      <g fill="#e2d5c3">
        <path d="M6 10h34v20H6zM6 36h16v34H6zM28 36h12v16H28zM62 70h28v22H62zM96 70h28v22H96zM62 106h20v26H62zM88 106h36v12H88zM142 12h22v34h-22zM170 12h30v18h-30zM142 70h40v20h-40zM142 106h18v28h-18zM62 148h42v20H62zM112 148h46v20h-46zM6 88h30v14H6zM6 108h30v26H6z" />
      </g>
      {/* Streets */}
      <path className="md-streets" d="M0 140h188M0 79H22M0 62h210M52 0v176M133 0v176M0 99h190M82 62" />
      <path className="md-streets md-streets--thin" d="M0 4h244M168 62v37M210 0v62" />
      {legs.map((leg, i) => (
        <path key={leg} d={leg} className={delivered[i] ? 'md-leg is-done' : i === next ? 'md-leg is-next' : 'md-leg'} />
      ))}
      <g transform={`translate(${MAP.start.x} ${MAP.start.y})`}>
        <circle r="6" fill="#fff" stroke="#3d4356" strokeWidth="3" />
      </g>
      {/* The van drives the last leg it finished, and waits beside the stop. */}
      <g key={van ?? 'start'} className={van === null ? 'md-van' : 'md-van md-van--drive'}
        style={van === null ? { transform: 'translate(44px, 154px)' } : { offsetPath: `path('${legs[van]}')` }}>
        <g transform="translate(0 -4)">
          <path d="M-13-9H4v14h-17z" fill="#1f2740" />
          <path d="M4-5h6l4 5v5H4z" fill="#1f2740" />
          <path d="M6-3h3.5l2.5 3.5H6z" fill="#bfe0ee" />
          <path d="M-10-5h11v3h-11z" fill="#ffb454" />
          <circle cx="-7" cy="6" r="3.2" fill="#1f2740" stroke="#fff" strokeWidth="1.5" />
          <circle cx="8" cy="6" r="3.2" fill="#1f2740" stroke="#fff" strokeWidth="1.5" />
        </g>
      </g>
    </svg>
  )
}

/** The parcel handed over, with a tick drawing itself. */
export function Delivered({ kind }) {
  return (
    <span className="md-handed">
      <Parcel kind={kind} />
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <circle cx="16" cy="16" r="14" />
        <path d="M9.5 16.5l4.5 4.5 9-9.5" pathLength="100" />
      </svg>
    </span>
  )
}
