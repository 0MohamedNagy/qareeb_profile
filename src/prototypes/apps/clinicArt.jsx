// Original flat illustrations for the patient follow-up app.

const Svg = ({ box = '0 0 64 64', children, ...props }) => (
  <svg viewBox={box} aria-hidden="true" focusable="false" {...props}>{children}</svg>
)

export const Doctor = () => (
  <Svg>
    <rect width="64" height="64" fill="#d5edf3" />
    <path d="M15 47V28c0-23 34-23 34 0v19z" fill="#2c2230" />
    <path d="M8 66c1-16 11-21 24-21s23 5 24 21z" fill="#fff" />
    <path d="M25 46l7 12 7-12z" fill="#2f8f9d" />
    <path d="M27 37h10v9l-5 5-5-5z" fill="#d99a74" />
    <ellipse cx="32" cy="29" rx="11.5" ry="13" fill="#e5aa85" />
    <path d="M20 28c0-17 24-18 24 0-7-1-12-5-14-9-2 5-5 8-10 9z" fill="#2c2230" />
    <g fill="none" stroke="#273049" strokeWidth="1.5"><circle cx="26.5" cy="30" r="3.6" /><circle cx="37.5" cy="30" r="3.6" /><path d="M30 30h4" /></g>
    <path d="M28.5 37q3.5 2.6 7 0" fill="none" stroke="#8a3f3f" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M18 48c-2 8 0 11 4 11" fill="none" stroke="#273049" strokeWidth="2" strokeLinecap="round" />
    <circle cx="23" cy="59" r="3" fill="#ffd36b" stroke="#273049" strokeWidth="1.5" />
  </Svg>
)

const pills = {
  softgel: (
    <g transform="rotate(-35 32 32)">
      <rect x="12" y="21" width="40" height="22" rx="11" fill="#ffc23d" />
      <path d="M20 27h17" stroke="#fff3cf" strokeWidth="4" strokeLinecap="round" />
    </g>
  ),
  tablet: (
    <>
      <path d="M12 28v8c0 8 9 14 20 14s20-6 20-14v-8z" fill="#8ea3c4" />
      <ellipse cx="32" cy="28" rx="20" ry="14" fill="#dbe4f2" />
      <path d="M22 36l20-16" stroke="#8ea3c4" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M18 24c2-4 6-6 10-7" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  capsule: (
    <g transform="rotate(40 32 32)">
      <path d="M22 32V21a10 10 0 0 1 20 0v11z" fill="#e5667f" />
      <path d="M22 32v11a10 10 0 0 0 20 0V32z" fill="#fbe0e5" />
      <path d="M27 21v7" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    </g>
  ),
}

export const Pill = ({ id }) => <Svg>{pills[id]}</Svg>

const times = {
  morning: <><path d="M5 18h14M7 18a5 5 0 0 1 10 0M12 6v3M5.5 11.5l2 2M18.5 11.5l-2 2" /></>,
  noon: <><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4" /></>,
  night: <path d="M19 15A8 8 0 0 1 9 5a8 8 0 1 0 10 10z" />,
}

export const TimeOfDay = ({ id }) => (
  <Svg box="0 0 24 24" className="px-glyph">{times[id]}</Svg>
)

/** A clipboard and a speech bubble: the questions to take along. */
export const Notes = () => (
  <Svg box="0 0 96 80" className="cl-notes">
    <rect x="10" y="10" width="46" height="64" rx="8" fill="#fff" />
    <rect x="22" y="5" width="22" height="11" rx="4" fill="#ffd36b" />
    <path d="M19 28h28M19 40h28M19 52h18" stroke="#9cc9d6" strokeWidth="4" strokeLinecap="round" />
    <g className="cl-bubble">
      <path d="M48 36h34a9 9 0 0 1 9 9v10a9 9 0 0 1-9 9h-4l2 11-14-11H48a9 9 0 0 1-9-9V45a9 9 0 0 1 9-9z" fill="#ffd36b" />
      <path d="M60 46c1-6 12-5 10 1-1 3-5 3-5 6M65 58h.1" fill="none" stroke="#3b2a00" strokeWidth="3.4" strokeLinecap="round" />
    </g>
  </Svg>
)
