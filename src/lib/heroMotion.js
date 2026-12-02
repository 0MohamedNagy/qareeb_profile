import { useEffect } from 'react'
import { clamp } from './motion.js'

const REACH = 3 // how far, in px, a button leans toward the mouse

/**
 * Drives the first screen. Sets on the section: --px and --py (-1 to 1, eased) for depth layers,
 * --mx and --my (px) for the light under the mouse, --away (0 to 1) as it scrolls off, and
 * data-offscreen so that loops rest. Only a mouse or pen steers; a finger just scrolls.
 */
export function useHeroMotion(ref, still) {
  useEffect(() => {
    const el = ref.current
    if (!el || still) return undefined
    const aim = { x: 0, y: 0, mx: el.clientWidth / 2, my: el.clientHeight / 2 }
    const now = { ...aim }
    let frame = 0

    const step = () => {
      let moving = false
      for (const key of Object.keys(now)) {
        now[key] += (aim[key] - now[key]) * 0.08
        if (Math.abs(aim[key] - now[key]) > 0.001) moving = true
      }
      el.style.setProperty('--px', now.x.toFixed(4))
      el.style.setProperty('--py', now.y.toFixed(4))
      el.style.setProperty('--mx', `${now.mx.toFixed(1)}px`)
      el.style.setProperty('--my', `${now.my.toFixed(1)}px`)
      frame = moving ? requestAnimationFrame(step) : 0
    }
    const wake = () => {
      if (!frame && el.dataset.paused !== 'true') frame = requestAnimationFrame(step)
    }
    const move = (event) => {
      if (event.pointerType === 'touch') return
      const box = el.getBoundingClientRect()
      aim.mx = event.clientX - box.left
      aim.my = event.clientY - box.top
      aim.x = clamp((aim.mx / box.width) * 2 - 1, -1, 1)
      aim.y = clamp((aim.my / box.height) * 2 - 1, -1, 1)
      el.dataset.pointer = 'in'
      wake()
    }
    const leave = () => {
      aim.x = 0
      aim.y = 0
      delete el.dataset.pointer
      wake()
    }
    const lean = (event) => {
      const button = event.currentTarget
      if (event.pointerType === 'touch' || el.dataset.paused === 'true') return
      const box = button.getBoundingClientRect()
      const x = ((event.clientX - box.left) / box.width) * 2 - 1
      const y = ((event.clientY - box.top) / box.height) * 2 - 1
      button.style.translate = `${(x * REACH).toFixed(1)}px ${(y * REACH).toFixed(1)}px`
    }
    const settle = (event) => { event.currentTarget.style.translate = '' }
    // The hero drifts away as you scroll only on wide screens; on a one-column phone it would only cost frames.
    const wide = window.matchMedia('(min-width: 60rem)')
    const scroll = () => el.style.setProperty('--away', wide.matches ? clamp(window.scrollY / (el.offsetHeight || 1)).toFixed(3) : '0')

    const buttons = [...el.querySelectorAll('.actions .button')]
    buttons.forEach((b) => {
      b.addEventListener('pointermove', lean)
      b.addEventListener('pointerleave', settle)
    })
    const seen = new IntersectionObserver((entries) => {
      el.dataset.offscreen = String(!entries.at(-1).isIntersecting)
    })
    seen.observe(el)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    window.addEventListener('scroll', scroll, { passive: true })
    scroll()

    return () => {
      cancelAnimationFrame(frame)
      seen.disconnect()
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      window.removeEventListener('scroll', scroll)
      buttons.forEach((b) => {
        b.removeEventListener('pointermove', lean)
        b.removeEventListener('pointerleave', settle)
        b.style.translate = ''
      })
      for (const name of ['--px', '--py', '--mx', '--my', '--away']) el.style.removeProperty(name)
      delete el.dataset.pointer
      delete el.dataset.offscreen
    }
  }, [ref, still])
}
