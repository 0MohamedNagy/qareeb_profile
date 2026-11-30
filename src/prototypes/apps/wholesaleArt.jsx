// Original flat packshots for the invented goods of the wholesale app.

const art = {
  oil: (
    <>
      <path d="M26 6h12v8l7 9v31a4 4 0 0 1-4 4H23a4 4 0 0 1-4-4V23l7-9z" fill="#f4b323" />
      <rect x="25" y="3" width="14" height="6" rx="2" fill="#2f6b3a" />
      <rect x="19" y="30" width="26" height="18" fill="#fff6dd" />
      <path d="M32 33c5 5 6 8 0 12-6-4-5-7 0-12z" fill="#2f6b3a" />
    </>
  ),
  rice: (
    <>
      <path d="M17 14c4-3 26-3 30 0l3 40c0 3-2 4-5 4H19c-3 0-5-1-5-4z" fill="#e8d9b5" />
      <path d="M20 7h24l3 7H17z" fill="#c9b27c" />
      <circle cx="32" cy="35" r="12" fill="#a4382c" />
      <g fill="#fff7e6"><ellipse cx="28" cy="33" rx="2" ry="4.5" transform="rotate(35 28 33)" /><ellipse cx="34" cy="31" rx="2" ry="4.5" transform="rotate(-20 34 31)" /><ellipse cx="34" cy="40" rx="2" ry="4.5" transform="rotate(70 34 40)" /></g>
    </>
  ),
  water: (
    <>
      <path d="M26 8h12v6c6 3 7 6 7 12v28a4 4 0 0 1-4 4H23a4 4 0 0 1-4-4V26c0-6 1-9 7-12z" fill="#bfe3f6" />
      <rect x="26" y="3" width="12" height="7" rx="2" fill="#1f6fb2" />
      <rect x="19" y="29" width="26" height="15" fill="#1f6fb2" />
      <path d="M22 37c4-4 8 4 12 0s6-2 8-1" stroke="#fff" strokeWidth="2.5" fill="none" />
      <path d="M24 48v7" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  juice: (
    <>
      <path d="M18 18l7-9h14l7 9v36a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4z" fill="#ff8a34" />
      <path d="M25 9h14l7 9H18z" fill="#ffb070" />
      <circle cx="32" cy="37" r="10" fill="#ffd36b" />
      <path d="M32 27v20M22 37h20M25 30l14 14M39 30L25 44" stroke="#ff8a34" strokeWidth="1.6" />
      <path d="M38 9l5-7" stroke="#2f6b3a" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  soap: (
    <>
      <rect x="10" y="30" width="44" height="26" rx="8" fill="#8f78cf" />
      <rect x="15" y="35" width="34" height="16" rx="6" fill="#d9ccf6" />
      <circle cx="22" cy="18" r="8" fill="#e8e0fb" /><circle cx="38" cy="22" r="5" fill="#e8e0fb" /><circle cx="46" cy="11" r="6" fill="#e8e0fb" />
    </>
  ),
  tea: (
    <>
      <rect x="15" y="12" width="34" height="46" rx="5" fill="#a4382c" />
      <path d="M15 23h34" stroke="#f4cf7a" strokeWidth="2" />
      <path d="M24 34h14v6a7 7 0 0 1-14 0zM38 35h3a3 3 0 0 1 0 7h-4" fill="none" stroke="#fff3d6" strokeWidth="2.5" />
      <path d="M28 30c-3-3 3-4 0-7M34 30c-3-3 3-4 0-7" stroke="#fff3d6" strokeWidth="1.8" fill="none" />
    </>
  ),
}

export default function Pack({ id }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <ellipse cx="32" cy="59" rx="19" ry="3" fill="#131a2e" opacity="0.09" />
      {art[id]}
    </svg>
  )
}
