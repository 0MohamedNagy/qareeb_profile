// The warehouse and where each courier is heading. Positions are drawn, not real geography.
const ROUTES = {
  ahmed: { d: 'M180 92H132V50H70', end: [70, 50] },
  mahmoud: { d: 'M180 92V132H236V148H296', end: [296, 148] },
  karim: { d: 'M180 92H150V140H64', end: [64, 140] },
  yasser: { d: 'M180 92H236V42H298', end: [298, 42] },
}

export default function CourierMap({ couriers, label, home }) {
  return (
    <svg className="db-map" viewBox="0 0 360 180" role="img" aria-label={label} direction="ltr">
      <path className="db-map__river" d="M-10 8C60 30 20 80 28 108S6 160 18 190" />
      <path className="db-map__park" d="M92 66h28v26H92zM250 66h60v44h-60zM190 20h30v24h-30z" />
      <path className="db-map__streets" d="M0 50h360M0 92h360M0 140h360M70 0v180M132 0v180M236 0v180M310 0v180M180 0v92M150 92v88" />
      {couriers.map((courier) => (
        <g key={courier.id} style={{ '--hue': courier.hue }}>
          {courier.active && <path className="db-map__route" d={ROUTES[courier.id].d} />}
          <g transform={`translate(${ROUTES[courier.id].end.join(' ')})`}>
            <circle className={courier.active ? 'db-map__pin is-active' : 'db-map__pin'} r="5" />
            <text y="-10" textAnchor="middle">{courier.area}</text>
          </g>
        </g>
      ))}
      <g transform="translate(180 92)">
        <rect className="db-map__home" x="-13" y="-13" width="26" height="26" rx="8" />
        <path className="db-map__roof" d="M-7 0l7-6 7 6v7H-7z" />
        <text y="27" textAnchor="middle">{home}</text>
      </g>
      {couriers.filter((c) => c.active).map((courier) => (
        <g key={courier.id} className="db-map__rider" style={{ '--hue': courier.hue, offsetPath: `path('${ROUTES[courier.id].d}')` }}>
          <circle r="11" />
          <text y="4" textAnchor="middle">{courier.initial}</text>
        </g>
      ))}
    </svg>
  )
}
