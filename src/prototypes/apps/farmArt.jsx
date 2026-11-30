// Original drawings for the farm app: the fields seen from above, the crops and the sync picture.

import { FIELDS } from './farmFields.js'

const Svg = ({ box = '0 0 64 64', children, ...props }) => (
  <svg viewBox={box} aria-hidden="true" focusable="false" {...props}>{children}</svg>
)

export function FieldMap({ dry }) {
  return (
    <Svg box="0 0 244 150">
      <rect width="244" height="150" fill="#d9c39a" />
      <path className="fm-canal" d="M-4 74H106V58h142" fill="none" stroke="#5fb4d9" strokeWidth="6" />
      <path d="M-4 74H106V58h142" fill="none" stroke="#e8f7ff" strokeWidth="1.4" strokeDasharray="5 11" className="fm-flow" />
      {Object.entries(FIELDS).map(([id, f]) => (
        <g key={id}>
          <rect x={f.x} y={f.y} width={f.w} height={f.h} rx="7" fill={dry.includes(id) ? '#d3b46a' : f.ground} />
          {Array.from({ length: Math.floor((f.h - 4) / 11) }, (_, row) => (
            <g key={row}>
              <path d={`M${f.x + 7} ${f.y + 9 + row * 11}h${f.w - 14}`} stroke={f.rows} strokeWidth="5" strokeLinecap="round" strokeDasharray="1 8" />
              <path d={`M${f.x + 12} ${f.y + 7 + row * 11}h${f.w - 24}`} stroke={f.fruit} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="0.1 24" />
            </g>
          ))}
        </g>
      ))}
      <g transform="translate(101 112)"><circle r="6" fill="#3d6b2a" /><circle cx="3" cy="-3" r="4" fill="#5a8c3c" /></g>
      <g transform="translate(121 29)"><circle r="5" fill="#3d6b2a" /><circle cx="2" cy="-3" r="3" fill="#5a8c3c" /></g>
    </Svg>
  )
}

const leaf = (x, y, r, fill = '#4f8a2f') => <ellipse cx={x} cy={y} rx="5" ry="11" fill={fill} transform={`rotate(${r} ${x} ${y})`} />

const crops = {
  1: (
    <>
      <circle cx="32" cy="37" r="19" fill="#e0523f" />
      <path d="M32 21l-11-4 7 8-5 7 9-4 9 4-4-7 8-7-11 3-1-9z" fill="#3f7a2f" />
      <path d="M21 36c1-5 3-7 6-9" fill="none" stroke="#ffb4a6" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  2: (
    <>
      <g transform="rotate(42 32 32)"><rect x="22" y="6" width="19" height="52" rx="9.5" fill="#4f8f3a" /><path d="M28 14v36M35 18v28" stroke="#a8d37f" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="6 5" /></g>
      <circle cx="49" cy="14" r="6" fill="#ffd36b" />
    </>
  ),
  3: (
    <>
      <path d="M32 21c7-6 21-3 20 13-1 14-8 24-13 22-3-1-4-2-7-2s-4 1-7 2c-5 2-12-8-13-22-1-16 13-19 20-13z" fill="#f09a24" />
      <path d="M32 23c0-9 3-13 8-15" fill="none" stroke="#3f7a2f" strokeWidth="5" strokeLinecap="round" />
      <path d="M20 33c0-4 2-7 5-8" fill="none" stroke="#ffd28a" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  4: (
    <>
      <path d="M32 58V34M32 52C24 46 18 46 16 40M32 48c8-5 13-5 15-12" fill="none" stroke="#3f7a2f" strokeWidth="3" strokeLinecap="round" />
      {leaf(32, 15, 0)}{leaf(22, 29, -70, '#69a544')}{leaf(42, 29, 70, '#69a544')}
      {leaf(13, 37, -35)}{leaf(50, 32, 35)}
    </>
  ),
}

export const Crop = ({ id }) => <Svg>{crops[id]}</Svg>

/** The phone and the cloud: dots travel between them while entries wait. */
export const SyncArt = ({ waiting }) => (
  <Svg box="0 0 220 56" className="fm-sync__art" data-waiting={waiting}>
    <rect x="12" y="6" width="28" height="46" rx="7" fill="#fff" />
    <path d="M20 17h12M20 25h12M20 33h8" stroke="#8a9b73" strokeWidth="3" strokeLinecap="round" />
    <path className="fm-sync__path" d="M52 30h98" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="1 12" />
    <path d="M170 46a15 15 0 0 1-2-30 20 20 0 0 1 37 7 12 12 0 0 1-2 23z" fill="#fff" />
    {waiting
      ? <path d="M185 24v11M185 41h.1" stroke="#8a5a00" strokeWidth="4" strokeLinecap="round" />
      : <path className="fm-sync__tick" d="M177 32l6 6 11-12" fill="none" stroke="#2f6b1c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength="100" />}
  </Svg>
)
