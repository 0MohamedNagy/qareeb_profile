import { useEffect, useRef } from 'react'

/** Sets --mx and --my on the card under the mouse, inside the element. */
export function useGlare() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia?.('(hover: hover)').matches) return undefined
    const move = (event) => {
      const card = event.target.closest('.card')
      if (!card) return
      const box = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${event.clientX - box.left}px`)
      card.style.setProperty('--my', `${event.clientY - box.top}px`)
    }
    el.addEventListener('pointermove', move)
    return () => el.removeEventListener('pointermove', move)
  }, [])

  return ref
}
