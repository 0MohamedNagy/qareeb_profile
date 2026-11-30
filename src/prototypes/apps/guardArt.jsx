// Original drawings and icons of the guard app. Everything is flat inline SVG, so several copies can
// share a page without clashing ids.

const paths = {
  bell: 'M6 17v-6a6 6 0 0 1 12 0v6l2 1H4zM10 21h4',
  alert: 'M12 4l9 16H3zM12 10v4M12 17h.01',
  door: 'M5 21V4l10-1v18M15 5h4v16M3 21h18M12 12h.01',
  visitor: 'M10 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M3 20c.5-4 3-6 7-6s6.5 2 7 6M18 8v6M15 11h6',
  fault: 'M14.5 4a5 5 0 0 0-5 6.5L4 16l4 4 5.5-5.5a5 5 0 0 0 6.5-6l-3 3-3.500-1-1-3.500z',
  other: 'M5 12h.01M12 12h.01M19 12h.01',
  enter: 'M14 4h5v16h-5M3 12h11M10 8l4 4-4 4',
  leave: 'M10 4H5v16h5M9 12h11M16 8l4 4-4 4',
  radio: 'M7 9h10v12H7zM10 9V3M10 13h4M10 17h4',
  book: 'M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM9 9h6M9 13h4',
  gate: 'M4 21V6M20 21V6M4 9h16M8 9v12M12 9v12M16 9v12',
}

export function Icon({ name }) {
  return (
    <svg className="px-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  )
}

/** The site at night. On duty the torch comes on and sweeps the yard. */
export function NightSite({ on }) {
  return (
    <svg className={on ? 'ng-scene is-on' : 'ng-scene'} viewBox="0 0 244 96" aria-hidden="true" focusable="false" direction="ltr">
      <g className="ng-scene__stars" fill="#fff">
        <circle cx="18" cy="14" r="1.2" /><circle cx="52" cy="26" r="0.8" /><circle cx="86" cy="9" r="1" />
        <circle cx="128" cy="20" r="0.8" /><circle cx="162" cy="7" r="1.2" /><circle cx="232" cy="30" r="0.9" />
      </g>
      <path d="M205 8a13 13 0 1 0 15 18 11 11 0 0 1-15-18z" fill="#ffd97a" />
      <g fill="#1b2a66">
        <path d="M0 52h30V34h26v18h14v40H0z" />
        <path d="M96 40h40V26h24v66H96z" />
        <path d="M168 56l22-12 22 12v36h-44z" />
      </g>
      <g fill="#ffd97a">
        <path d="M7 60h5v6H7zM19 60h5v6h-5zM37 42h5v6h-5zM37 55h5v6h-5zM104 50h5v6h-5zM116 62h5v6h-5zM142 36h5v6h-5zM142 50h5v6h-5z" opacity="0.85" />
        <path d="M48 42h5v6h-5zM116 50h5v6h-5zM104 62h5v6h-5zM182 62h5v6h-5z" opacity="0.28" />
      </g>
      {/* Torch beam, under the guard. */}
      <path className="ng-scene__beam" d="M193 71L112 66v24z" fill="#ffd97a" />
      {/* Fence */}
      <path d="M0 78h172M0 86h172" stroke="#5566ad" strokeWidth="1.5" />
      <path d="M6 72v20M22 72v20M38 72v20M54 72v20M70 72v20M86 72v20" stroke="#5566ad" strokeWidth="2.5" />
      {/* Booth */}
      <path d="M210 52h32v40h-32z" fill="#e9edfb" />
      <path d="M206 46h40v8h-40z" fill="#ff8a5c" />
      <path className="ng-scene__window" d="M216 60h20v14h-20z" />
      {/* Guard */}
      <g>
        <circle cx="199" cy="60" r="5" fill="#f2c29b" />
        <path d="M193 57c0-7 12-7 12 0h2v2h-16v-2z" fill="#0b1236" />
        <path d="M192 68c1-4 13-4 14 0l1 13h-16z" fill="#3d5af1" />
        <path d="M194 81h4l-1 11h-4zM201 81h4l1 11h-4z" fill="#0b1236" />
        <path d="M201 71l-9 1" stroke="#f2c29b" strokeWidth="3" strokeLinecap="round" />
        <circle cx="201" cy="72" r="1.6" fill="#ffd97a" />
      </g>
      <path d="M0 92h244v4H0z" fill="#070c24" />
    </svg>
  )
}

const legs = ['M122 156V132', 'M122 132V116H48V100', 'M48 100V64H20V32H56', 'M56 32H120V54H196V40']

/** The site seen from above, with the patrol path. A leg turns solid once its point is checked. */
export function SitePlan({ done, next }) {
  return (
    <svg viewBox="0 0 244 160" aria-hidden="true" focusable="false" direction="ltr">
      <rect width="244" height="160" fill="#dfe6f5" />
      <rect x="8" y="8" width="228" height="140" rx="10" fill="#eef2fb" stroke="#8d9ac4" strokeWidth="2" strokeDasharray="7 3" />
      {/* Back store */}
      <rect x="30" y="16" width="62" height="38" rx="4" fill="#b9c4e4" />
      <path d="M38 16v38M50 16v38M62 16v38M74 16v38M84 16v38" stroke="#a7b3da" strokeWidth="2" />
      {/* Offices */}
      <rect x="82" y="66" width="76" height="40" rx="5" fill="#c9d2ec" />
      <path d="M90 74h14v9H90zM113 74h14v9h-14zM136 74h14v9h-14zM90 90h14v9H90zM113 90h14v9h-14zM136 90h14v9h-14z" fill="#f6f8ff" />
      {/* Power room */}
      <rect x="178" y="18" width="42" height="34" rx="4" fill="#b9c4e4" />
      <path d="M215 22l-9 12h7l-4 11 12-15h-7l4-8z" fill="#f4b323" />
      {/* Car park */}
      <path d="M18 80v52M30 112v22M46 112v22M62 112v22M78 112v22M18 112h70" stroke="#a7b3da" strokeWidth="1.5" fill="none" />
      <rect x="33" y="116" width="10" height="17" rx="3" fill="#7483b8" />
      <rect x="65" y="116" width="10" height="17" rx="3" fill="#e07a52" />
      {/* Trees */}
      <g fill="#9ccbae"><circle cx="176" cy="92" r="9" /><circle cx="196" cy="108" r="11" /><circle cx="218" cy="88" r="8" /><circle cx="214" cy="128" r="9" /></g>
      {/* Gate */}
      <path d="M102 148h40" stroke="#eef2fb" strokeWidth="4" />
      <rect x="96" y="140" width="6" height="14" rx="2" fill="#26325e" /><rect x="142" y="140" width="6" height="14" rx="2" fill="#26325e" />
      {legs.map((leg, i) => (
        <path key={leg} d={leg} className={done[i] ? 'ng-leg is-done' : i === next ? 'ng-leg is-next' : 'ng-leg'} pathLength={done[i] ? 100 : undefined} />
      ))}
    </svg>
  )
}

/** The report leaving for the supervisor. */
export function Sent() {
  return (
    <svg className="ng-sent" viewBox="0 0 160 90" aria-hidden="true" focusable="false">
      <g className="ng-sent__waves" fill="none" strokeWidth="2">
        <circle cx="80" cy="45" r="26" /><circle cx="80" cy="45" r="34" /><circle cx="80" cy="45" r="43" />
      </g>
      <path d="M80 14l24 9v18c0 17-10 28-24 35-14-7-24-18-24-35V23z" className="ng-sent__shield" />
      <path className="ng-sent__tick" d="M68 45l9 9 16-18" pathLength="100" />
    </svg>
  )
}
