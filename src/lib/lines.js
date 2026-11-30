import { useLayoutEffect } from 'react'

/** Sets --line on every .word inside the element. */
export function useLines(ref, ...changed) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const number = () => {
      let line = -1
      let top = -Infinity
      for (const word of el.querySelectorAll('.word')) {
        // offsetTop ignores the transform the words are animating from.
        if (word.offsetTop > top + 4) line += 1
        top = word.offsetTop
        word.style.setProperty('--line', line)
      }
    }
    number()
    window.addEventListener('resize', number)
    return () => window.removeEventListener('resize', number)
  }, [ref, ...changed]) // eslint-disable-line react-hooks/exhaustive-deps
}
