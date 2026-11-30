// Original flat illustrations for the salon booking app.

const Svg = ({ box = '0 0 64 64', children, ...props }) => (
  <svg viewBox={box} aria-hidden="true" focusable="false" {...props}>{children}</svg>
)

/** An arched mirror, a vase with a branch, scissors and a comb. */
export const Vanity = () => (
  <Svg box="0 0 112 120" className="sa-vanity">
    <path d="M22 108V48a34 34 0 0 1 68 0v60z" fill="#f6d9c6" />
    <path d="M29 108V49a27 27 0 0 1 54 0v59z" fill="#fdf1ea" />
    <path className="sa-shine" d="M39 62c0-14 7-23 15-26M39 76v-6" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    <path d="M6 108h102" stroke="#f6d9c6" strokeWidth="4" strokeLinecap="round" />
    <g className="sa-branch">
      <path d="M20 88C18 70 12 62 6 54M19 76c5-8 9-11 14-12" fill="none" stroke="#7fa06f" strokeWidth="2" strokeLinecap="round" />
      <g fill="#9dbd89"><ellipse cx="7" cy="56" rx="4" ry="7" transform="rotate(-38 7 56)" /><ellipse cx="18" cy="63" rx="3.5" ry="6" transform="rotate(30 18 63)" /><ellipse cx="32" cy="64" rx="3.5" ry="6" transform="rotate(62 32 64)" /><ellipse cx="11" cy="72" rx="3" ry="6" transform="rotate(-62 11 72)" /></g>
    </g>
    <path d="M13 87h14l-2 5c5 4 5 16-1 16h-8c-6 0-6-12-1-16z" fill="#e58f76" />
    <g fill="none" stroke="#5a1c45" strokeWidth="3" strokeLinecap="round">
      <circle cx="61" cy="101" r="5" /><circle cx="78" cy="101" r="5" /><path d="M64 97l17-27M75 97L58 70" />
    </g>
    <path d="M91 80h9v28h-9zM91 85h-5M91 90h-5M91 95h-5M91 100h-5" fill="#ffd36b" stroke="#ffd36b" strokeWidth="2" strokeLinecap="round" />
    <path className="sa-spark" d="M96 22l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5z" fill="#ffd36b" />
  </Svg>
)

const services = {
  cut: (
    <>
      <g fill="none" stroke="#7a2a5f" strokeWidth="3.4" strokeLinecap="round"><circle cx="22" cy="46" r="7" /><circle cx="42" cy="46" r="7" /><path d="M26 40L45 10M38 40L19 10" /></g>
      <circle cx="32" cy="30" r="2.5" fill="#e58f76" />
    </>
  ),
  color: (
    <>
      <path d="M10 34h34a17 17 0 0 1-34 0z" fill="#7a2a5f" />
      <path d="M14 34c2-7 7-4 9-9 4 6 11 1 13 6 2-3 5-1 5 3z" fill="#e58f76" />
      <path d="M38 30L52 9" stroke="#4d3b63" strokeWidth="4" strokeLinecap="round" />
      <path d="M34 28l8 6-6 6c-3 2-8-2-7-6z" fill="#ffd36b" />
    </>
  ),
  care: (
    <>
      <circle cx="30" cy="33" r="19" fill="#f2c4a8" />
      <path d="M11 33c0-26 38-26 38 0-6-2-11-6-14-11-5 7-14 11-24 11z" fill="#7a2a5f" />
      <path d="M21 37q3 3 6 0M34 37q3 3 6 0M26 45q4 3 8 0" fill="none" stroke="#4d2438" strokeWidth="2" strokeLinecap="round" />
      <path d="M44 51c0-9 5-14 13-14 0 9-5 14-13 14z" fill="#7fa06f" />
    </>
  ),
  nails: (
    <>
      <rect x="18" y="28" width="22" height="28" rx="7" fill="#e5667f" />
      <rect x="23" y="8" width="12" height="21" rx="4" fill="#4d3b63" />
      <path d="M23 36v13" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
      <path d="M50 15l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#ffd36b" />
    </>
  ),
}

export const ServiceArt = ({ id }) => <Svg>{services[id]}</Svg>

const people = {
  salma: { bg: '#f7dfe9', skin: '#e9b391', hair: '#3a2230', top: '#8a2f6b', back: <path d="M15 52V29c0-24 34-24 34 0v23z" />, front: <path d="M20 29c0-17 24-17 24 0-9 0-16-4-18-8-1 4-3 7-6 8z" /> },
  nada: { bg: '#fdeccb', skin: '#d99a74', hair: '#6b3a22', top: '#2f6b62', back: <><circle cx="32" cy="11" r="8" /><circle cx="32" cy="29" r="15" /></>, front: <path d="M19 29c0-17 26-17 26 0-6-1-9-4-10-7-4 5-9 7-16 7z" /> },
  rana: { bg: '#dfeaf6', skin: '#f0c3a2', hair: '#1f2440', top: '#c4506a', back: <path d="M16 44c-4-5 0-8-1-14C15 6 49 6 49 30c-1 6 3 9-1 14z" />, front: <path d="M20 28c1-15 24-16 24 0-8-2-11-5-13-8-2 4-6 7-11 8z" /> },
}

export function Portrait({ id }) {
  const p = people[id]
  return (
    <Svg className="sa-portrait">
      <rect width="64" height="64" fill={p.bg} />
      <g fill={p.hair}>{p.back}</g>
      <path d="M10 66c1-15 10-20 22-20s21 5 22 20z" fill={p.top} />
      <path d="M27 38h10v10a5 5 0 0 1-10 0z" fill={p.skin} />
      <ellipse cx="32" cy="30" rx="12" ry="13.5" fill={p.skin} />
      <g fill={p.hair}>{p.front}</g>
      <path d="M26.5 31h.1M37.5 31h.1" stroke="#2b1a24" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M28 37q4 3 8 0" fill="none" stroke="#8a3f3f" strokeWidth="1.6" strokeLinecap="round" />
    </Svg>
  )
}

export const EmptyCalendar = () => (
  <Svg box="0 0 120 96" className="sa-emptyart">
    <ellipse cx="60" cy="89" rx="42" ry="4" fill="#131a2e" opacity="0.07" />
    <rect x="22" y="16" width="76" height="68" rx="12" fill="#fff" stroke="#e3c8da" strokeWidth="2" />
    <path d="M22 30a14 14 0 0 1 14-14h48a14 14 0 0 1 14 14v6H22z" fill="#8a2f6b" />
    <path d="M40 9v14M80 9v14" stroke="#4d3b63" strokeWidth="5" strokeLinecap="round" />
    <g fill="#f1e2ec">{[0, 1, 2, 3].map((x) => [0, 1].map((y) => <rect key={`${x}${y}`} x={31 + x * 16} y={44 + y * 17} width="10" height="10" rx="3" />))}</g>
    <g className="sa-emptyplus"><circle cx="94" cy="72" r="14" fill="#ffd36b" /><path d="M94 66v12M88 72h12" stroke="#3b2400" strokeWidth="3" strokeLinecap="round" /></g>
  </Svg>
)
