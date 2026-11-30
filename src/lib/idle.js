/** Runs fn once the page has loaded and the browser has a quiet moment. Returns a cancel. */
export function whenIdle(fn) {
  let id = 0
  const later = () => {
    id = window.requestIdleCallback ? window.requestIdleCallback(fn, { timeout: 2000 }) : window.setTimeout(fn, 600)
  }
  if (document.readyState === 'complete') later()
  else window.addEventListener('load', later, { once: true })
  return () => {
    window.removeEventListener('load', later)
    if (window.cancelIdleCallback) window.cancelIdleCallback(id)
    else clearTimeout(id)
  }
}

/** The shortest gap between decorative frames, in ms: about 30 a second on touch screens. */
export const frameGap = () => (window.matchMedia('(pointer: coarse)').matches ? 31 : 0)
