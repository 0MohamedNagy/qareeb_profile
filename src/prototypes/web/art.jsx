// Packshots for every invented good, and the storefront's delivery scene.
import Pack from '../apps/wholesaleArt.jsx'

const extra = {
  sugar: (
    <>
      <path d="M18 16h28l3 38c0 3-2 4-5 4H20c-3 0-5-1-5-4z" fill="#fdfdfd" stroke="#c9d3e4" strokeWidth="1.5" />
      <path d="M19 8h26l2 9H17z" fill="#2f6fc2" />
      <rect x="17" y="27" width="30" height="17" fill="#2f6fc2" />
      <g fill="#fff"><rect x="23" y="31" width="8" height="8" rx="1.5" transform="rotate(-10 27 35)" /><rect x="34" y="32" width="7" height="7" rx="1.5" transform="rotate(14 37 35)" /></g>
    </>
  ),
  pasta: (
    <>
      <rect x="17" y="8" width="30" height="50" rx="4" fill="#1d5c8f" />
      <rect x="23" y="26" width="18" height="24" rx="9" fill="#bfe0f2" />
      <g stroke="#e7a323" strokeWidth="4" strokeLinecap="round"><path d="M28 33l5 5M35 31l2 7M28 43l8 1" /></g>
      <path d="M22 16h20" stroke="#ffd36b" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  sauce: (
    <>
      <rect x="17" y="14" width="30" height="43" rx="5" fill="#c9342a" />
      <rect x="16" y="9" width="32" height="7" rx="2" fill="#b9c0cc" />
      <rect x="17" y="25" width="30" height="22" fill="#fff3e0" />
      <circle cx="32" cy="37" r="8" fill="#e0483a" />
      <path d="M32 30l-5-2M32 30l5-2M32 30v-5" stroke="#2f6b3a" strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  soda: (
    <>
      <rect x="19" y="10" width="26" height="48" rx="7" fill="#2f8f4e" />
      <rect x="23" y="5" width="18" height="7" rx="2" fill="#b9c0cc" />
      <circle cx="32" cy="35" r="10" fill="#f6e05e" />
      <circle cx="32" cy="35" r="7" fill="#fdf3a6" />
      <path d="M32 28v14M25 35h14M27 30l10 10M37 30L27 40" stroke="#d9b92b" strokeWidth="1.2" />
      <path d="M24 16v8" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    </>
  ),
  powder: (
    <>
      <path d="M15 16l7-8h20l7 8v38a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4z" fill="#2457b8" />
      <path d="M22 8h20l7 8H15z" fill="#5c8ae0" />
      <circle cx="32" cy="37" r="12" fill="#fff" />
      <path d="M32 28l2.500 6.500L41 37l-6.500 2.500L32 46l-2.500-6.500L23 37l6.500-2.500z" fill="#f0a500" />
    </>
  ),
  tissue: (
    <>
      <path d="M26 28c-2-12 6-10 7-20 6 8 12 8 8 20z" fill="#fff" stroke="#c9d3e4" strokeWidth="1.5" />
      <rect x="9" y="27" width="46" height="30" rx="7" fill="#e58fa8" />
      <ellipse cx="32" cy="29" rx="13" ry="3.500" fill="#8f3556" />
      <path d="M16 45c8-8 12 6 20-1s9-2 12-3" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </>
  ),
}

export function Goods({ id }) {
  if (!extra[id]) return <Pack id={id} />
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <ellipse cx="32" cy="59" rx="19" ry="3" fill="#131a2e" opacity="0.09" />
      {extra[id]}
    </svg>
  )
}

const Carton = ({ x, y, w = 34, h = 28 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={w} height={h} rx="3" fill="#e5b778" />
    <rect width={w} height="7" rx="3" fill="#f2ce98" />
    <rect x={w / 2 - 4} width="8" height="13" fill="#b9854a" />
    <path d={`M5 ${h - 7}h9`} stroke="#8a5f2f" strokeWidth="2" strokeLinecap="round" />
  </g>
)

/** The wholesaler's van on its way to a shop. */
export function DeliveryScene() {
  return (
    <svg className="st-scene" viewBox="0 0 260 170" aria-hidden="true" focusable="false">
      <circle cx="146" cy="82" r="76" fill="#fff" opacity="0.08" />
      <circle cx="146" cy="82" r="52" fill="#fff" opacity="0.07" />
      <g className="st-scene__shop">
        <rect x="186" y="62" width="62" height="86" rx="4" fill="#f7efe0" />
        <path d="M180 62h74l-6-18h-62z" fill="#ffd36b" />
        <path d="M180 62a9.250 9 0 0 0 18.500 0 9.250 9 0 0 0 18.500 0 9.250 9 0 0 0 18.500 0 9.250 9 0 0 0 18.500 0z" fill="#f4b323" />
        <rect x="196" y="92" width="22" height="56" rx="2" fill="#2d4a63" />
        <rect x="224" y="92" width="16" height="22" rx="2" fill="#9fd0e6" />
      </g>
      <g className="st-scene__van">
        <Carton x="32" y="46" /><Carton x="68" y="46" /><Carton x="50" y="19" />
        <rect x="18" y="74" width="100" height="56" rx="7" fill="#fff" />
        <path d="M118 90h24c5 0 8 2 11 7l12 17v16h-47z" fill="#fff" />
        <path d="M126 97h15c3 0 4 1 6 4l7 11h-28z" fill="#9fd0e6" />
        <rect x="18" y="108" width="100" height="9" fill="#ffd36b" />
        <g fill="#123c33"><rect x="31" y="84" width="14" height="14" rx="3" /><path d="M51 87h46v3H51zM51 94h30v3H51z" /></g>
        <rect x="14" y="125" width="155" height="9" rx="4" fill="#123c33" />
        {[46, 136].map((x) => (
          <g key={x} transform={`translate(${x} 136)`}>
            <circle r="14" fill="#0b1f1b" />
            <g className="st-scene__wheel"><circle r="6" fill="#d8e2df" /><path d="M-6 0H6M0-6V6" stroke="#0b1f1b" strokeWidth="1.5" /></g>
          </g>
        ))}
      </g>
      <path className="st-scene__road" d="M0 154h260" stroke="#fff" strokeOpacity="0.45" strokeWidth="3" strokeDasharray="16 12" />
    </svg>
  )
}
