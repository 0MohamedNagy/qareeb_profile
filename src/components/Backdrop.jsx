import { useEffect, useRef } from 'react'
import { onScrollFrame, reduced } from '../lib/motion'

// Blob layers move at different depths while the page scrolls.
const LAYERS = [
  [-0.08, [1, 5]],
  [-0.18, [2, 4]],
  [-0.3, [3, 6]],
]

export default function Backdrop() {
  const ref = useRef(null)

  useEffect(() => {
    if (reduced()) return undefined
    return onScrollFrame(() => ref.current.style.setProperty('--scroll', window.scrollY))
  }, [])

  return (
    <div ref={ref} className="backdrop" aria-hidden="true">
      {LAYERS.map(([depth, blobs]) => (
        <div key={depth} className="backdrop__layer" style={{ '--depth': depth }}>
          {blobs.map((n) => (
            <span key={n} className={`blob blob--${n}`} />
          ))}
        </div>
      ))}
    </div>
  )
}
