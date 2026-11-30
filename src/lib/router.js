// Three public routes, so no router package: '/', '/projects' and '/projects/<slug>'.
// Links stay ordinary <a href> elements; one listener turns same-origin clicks into history entries.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { openWith } from './transition.js'
import { jumpTo } from './smooth.js'

export function parsePath(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/' || path === '/index.html') return { name: 'home' }
  if (path === '/projects') return { name: 'projects' }
  const match = /^\/projects\/([^/]+)$/.exec(path)
  if (!match) return { name: 'notFound' }
  try {
    return { name: 'project', slug: decodeURIComponent(match[1]) }
  } catch {
    return { name: 'notFound' }
  }
}

const newKey = () => Math.random().toString(36).slice(2, 10)

function currentKey() {
  if (!window.history.state?.key) window.history.replaceState({ key: newKey() }, '')
  return window.history.state.key
}

/** Moves to the element named by the hash and hands it the keyboard, like a native anchor. */
function showHash(hash, smooth) {
  const target = hash.length > 1 && document.getElementById(hash.slice(1))
  if (!target) return false
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
  jumpTo(target, smooth)
  return true
}

/** The admin dashboard and files are left to the browser. */
const handled = (url) => url.origin === window.location.origin && parsePath(url.pathname).name !== 'notFound'

export function useRouter() {
  const [location, setLocation] = useState(() => ({
    path: window.location.pathname, hash: window.location.hash, y: null, count: 0,
  }))
  const positions = useRef(new Map())
  const key = useRef('')
  const path = useRef(window.location.pathname)

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    key.current = currentKey()

    const go = (y) => {
      path.current = window.location.pathname
      setLocation((old) => ({ path: path.current, hash: window.location.hash, y, count: old.count + 1 }))
    }
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target.closest?.('a[href]')
      if (!link || link.target || link.hasAttribute('download')) return
      const url = new URL(link.href)
      if (!handled(url)) return
      event.preventDefault()
      const samePage = url.pathname === path.current
      positions.current.set(key.current, window.scrollY)
      if (url.href !== window.location.href) {
        key.current = newKey()
        window.history.pushState({ key: key.current }, '', url)
      }
      if (!samePage) {
        // A project card's picture grows into the case page, where the browser can do that.
        const picture = link.closest('.card-link')?.querySelector('[data-shared]')
        return openWith(picture, () => flushSync(() => go(null)))
      }
      // After any menu has released its scroll lock.
      requestAnimationFrame(() => {
        if (!showHash(url.hash, true)) jumpTo(0, true)
      })
    }
    const onPop = () => {
      positions.current.set(key.current, window.scrollY)
      key.current = currentKey()
      const y = positions.current.get(key.current) ?? null
      if (window.location.pathname !== path.current) return go(y)
      if (y !== null) jumpTo(y)
      else if (!showHash(window.location.hash)) jumpTo(0)
    }
    document.addEventListener('click', onClick)
    window.addEventListener('popstate', onPop)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('popstate', onPop)
    }
  }, [])

  // After a new page has rendered: back to where it was, to its #section, or to the top.
  useLayoutEffect(() => {
    const { y, hash, count } = location
    // A first visit without a #section is left alone (reload keeps the browser's own behaviour).
    if (!count && !hash) return undefined
    let frame = 0
    let tries = 0
    // Pinned sections get their height a moment later, so aim again until the page is long enough.
    const place = () => {
      tries += 1
      if (y !== null) {
        jumpTo(y)
        if (Math.abs(window.scrollY - y) > 2 && tries < 60) frame = requestAnimationFrame(place)
        return
      }
      const found = showHash(hash)
      if (!found) {
        jumpTo(0)
        if (hash && tries < 60) frame = requestAnimationFrame(place)
      }
    }
    place()
    const settle = () => {
      if (tries < 60 && y === null && hash) showHash(hash)
      else if (y !== null) jumpTo(y)
    }
    window.addEventListener('layoutchange', settle)
    const stop = setTimeout(() => window.removeEventListener('layoutchange', settle), 1500)
    if (count && y === null && !hash) document.getElementById('main')?.focus({ preventScroll: true })
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(stop)
      window.removeEventListener('layoutchange', settle)
    }
  }, [location])

  return { ...parsePath(location.path), path: location.path }
}
