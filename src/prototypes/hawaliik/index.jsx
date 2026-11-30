// An interactive version of the Hawaliik app, built from its design. It runs entirely in the page:
// nothing is sent anywhere, and no real details are asked for. The app itself is in English.
import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/poppins/latin-600.css'
import '@fontsource/poppins/latin-700.css'
import { NO_FILTERS } from './data.js'
import { SignIn, Splash, Welcome } from './entry.jsx'
import { Home, Stories } from './home.jsx'
import { Product, Range, Settings, Source, Supplier } from './pages.jsx'
import { Filter, Report, Share } from './sheets.jsx'
import { App } from './app.js'
import { Icon } from './ui.jsx'
import './hawaliik.css'

const SCREENS = {
  splash: () => <Splash />, welcome: () => <Welcome />, signin: () => <SignIn />, home: () => <Home />, source: () => <Source />,
  product: (at) => <Product id={at.product} />, supplier: (at) => <Supplier id={at.supplier} />, fabrics: (at) => <Range id={at.supplier} />, settings: (at) => <Settings id={at.supplier} />,
}

// Shortcuts under the phone, in the site's language.
const JUMPS = [
  ['welcome', 'البداية', 'Start', [{ id: 'welcome' }]],
  ['home', 'الرئيسية', 'Home', [{ id: 'home' }]],
  ['product', 'المنتج', 'Product', [{ id: 'home' }, { id: 'product', product: 'knit' }]],
  ['supplier', 'المورّد', 'Supplier', [{ id: 'home' }, { id: 'supplier', supplier: 'katia' }]],
]

const keyed = (screen, n) => ({ ...screen, key: `${screen.id}-${screen.product ?? screen.supplier ?? ''}-${n}` })

export default function Hawaliik({ lang }) {
  const [nav, setNav] = useState({ stack: [keyed({ id: 'splash' }, 0)], move: 0 })
  const [view, setViewState] = useState({ tab: 'products', category: 'Fashion & Textiles', sub: 'all' })
  const [filters, setFilters] = useState(NO_FILTERS)
  const [query, setQuery] = useState('')
  const [saved, setSaved] = useState([])
  const [cart, setCart] = useState({})
  const [sent, setSent] = useState([])
  const [followed, setFollowed] = useState([])
  const [prefs, setPrefs] = useState({})
  const [seen, setSeen] = useState([])
  const [story, setStory] = useState(null)
  const [overlay, setOverlay] = useState(null)
  const [toast, setToast] = useState(null)
  const memory = useRef({})
  const count = useRef(1)
  const canvas = useRef(null)
  const touched = useRef(false)

  const go = useCallback((screen) => { touched.current = true; setNav((old) => ({ stack: [...old.stack, keyed(screen, count.current++)], move: 1 })) }, [])
  const back = useCallback(() => { touched.current = true; setNav((old) => (old.stack.length > 1 ? { stack: old.stack.slice(0, -1), move: -1 } : { stack: [keyed({ id: 'home' }, count.current++)], move: -1 })) }, [])
  const reset = useCallback((...screens) => {
    setOverlay(null)
    setStory(null)
    setNav({ stack: screens.map((s) => keyed(s, s.id === 'home' ? 'root' : count.current++)), move: 0 })
  }, [])
  const say = useCallback((text) => setToast({ text, n: count.current++ }), [])
  const onSeen = useCallback((i) => setSeen((old) => (old.includes(i) ? old : [...old, i])), [])
  const toggle = (set) => (id) => set((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id]))

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 2200)
    return () => clearTimeout(timer)
  }, [toast])

  const screen = nav.stack[nav.stack.length - 1]
  // A control that left the screen took the keyboard with it: hand focus to the new screen.
  useEffect(() => {
    if (touched.current && (document.activeElement === document.body || canvas.current.contains(document.activeElement))) {
      canvas.current.querySelector(`[data-key="${screen.key}"]`)?.focus({ preventScroll: true })
    }
  }, [screen.key])

  const items = Object.values(cart).reduce((a, b) => a + b, 0)
  const app = {
    screen, go, back, reset, say, memory, view, filters, setFilters, query, setQuery, saved, cart, sent, followed, prefs, seen,
    setView: (patch) => setViewState((old) => ({ ...old, ...patch })),
    save: toggle(setSaved),
    follow: toggle(setFollowed),
    setPref: (key, value) => setPrefs((old) => ({ ...old, [key]: value })),
    add: (item) => { setCart((old) => ({ ...old, [item.id]: (old[item.id] ?? 0) + 1 })); say(`${item.name} added to cart`) },
    send: (key, text) => { if (!sent.includes(key)) { setSent((old) => [...old, key]); say(text) } },
    sheet: (id, supplier) => setOverlay({ id, supplier }),
    openStory: setStory,
  }
  const close = () => setOverlay(null)
  const bar = screen.id === 'home' || screen.id === 'source'
  // Drags are measured on the page; the app is drawn scaled down, so they are scaled back.
  const unscale = (point) => {
    const el = canvas.current
    const k = el ? el.getBoundingClientRect().width / el.offsetWidth : 1
    return { x: point.x / k, y: point.y / k }
  }

  return (
    <MotionConfig reducedMotion="user" transformPagePoint={unscale}>
      <App.Provider value={app}>
        <div className="hw-wrap">
          <div className="px hw">
            <div className="px__screen">
              <div className="hw-canvas" ref={canvas} dir="ltr" lang="en" data-screen={screen.id} data-dark={story !== null || undefined}>
                <div className="hw-status" aria-hidden="true">
                  <span>3:14</span>
                  <svg viewBox="0 0 70 14" width="70" height="14"><path fill="currentColor" d="M0 9h3v5H0zM5 7h3v7H5zM10 4h3v10h-3zM15 1h3v13h-3zM31 3c3 0 6 1 8 3l-2 2c-3-3-9-3-12 0l-2-2c2-2 5-3 8-3zm0 5c1.500 0 3 .6 4 1.600L31 14l-4-4.400c1-1 2.500-1.600 4-1.600z" /><rect x="44" y="1.500" width="22" height="11" rx="3" fill="none" stroke="currentColor" opacity=".5" /><rect x="46" y="3.500" width="18" height="7" rx="1.500" fill="currentColor" /></svg>
                </div>
                <div className="hw-stage" inert={story !== null || overlay !== null}>
                  <AnimatePresence initial={false} custom={nav.move}>
                    <motion.div
                      key={screen.key} data-key={screen.key} tabIndex={-1} className="hw-screen" custom={nav.move}
                      variants={{
                        from: (move) => (move ? { x: move > 0 ? '100%' : '-28%', opacity: move > 0 ? 1 : 0.4 } : { opacity: 0 }),
                        on: { x: 0, opacity: 1 },
                        off: (move) => (move ? { x: move > 0 ? '-28%' : '100%', opacity: move > 0 ? 0 : 1, zIndex: move > 0 ? 0 : 2 } : { opacity: 0 }),
                      }}
                      initial="from" animate="on" exit="off" transition={{ type: 'tween', duration: 0.34, ease: [0.3, 0.7, 0.2, 1] }}
                    >
                      {SCREENS[screen.id](screen)}
                    </motion.div>
                  </AnimatePresence>
                  <AnimatePresence>
                    {bar && (
                      <motion.div className="hw-bar" role="group" aria-label="hawaliik" initial={{ y: 110 }} animate={{ y: 0 }} exit={{ y: 110 }}>
                        <button type="button" aria-label="Home" aria-current={screen.id === 'home' ? 'page' : undefined} onClick={() => { memory.current.home = 0; if (screen.id === 'home') canvas.current.querySelector('.hw-home')?.scrollTo({ top: 0, behavior: 'smooth' }); else reset({ id: 'home' }) }}><Icon name="home" size={22} /></button>
                        <button type="button" aria-label={`Cart, ${items} items`} onClick={() => say(items ? `${items} in your cart` : 'Your cart is empty')}>
                          <Icon name="cart" size={22} />
                          {items > 0 && <motion.i key={items} initial={{ scale: 1.8 }} animate={{ scale: 1 }}>{items}</motion.i>}
                        </button>
                        <motion.button type="button" className="hw-bar__plus" aria-label="Start sourcing" aria-current={screen.id === 'source' ? 'page' : undefined} whileTap={{ scale: 0.85, rotate: 90 }} onClick={() => { if (screen.id !== 'source') go({ id: 'source' }) }}><Icon name="plus" /></motion.button>
                        <button type="button" aria-label="Messages" onClick={() => say(sent.length ? `${sent.length} requests sent` : 'No messages yet')}><Icon name="mail" size={22} /></button>
                        <button type="button" aria-label="Sign out" onClick={() => reset({ id: 'welcome' })}><Icon name="user" size={22} /></button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <AnimatePresence>{story !== null && <Stories key="stories" start={story} onSeen={onSeen} onClose={() => setStory(null)} />}</AnimatePresence>
                <AnimatePresence>
                  {overlay?.id === 'filter' && <Filter key="filter" onClose={close} />}
                  {overlay?.id === 'report' && <Report key="report" supplier={overlay.supplier} onClose={close} />}
                  {overlay?.id === 'share' && <Share key="share" supplier={overlay.supplier} onClose={close} />}
                </AnimatePresence>
                <div className="hw-toasts" role="status">
                  <AnimatePresence>{toast && <motion.p key={toast.n} initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}><Icon name="check" size={15} />{toast.text}</motion.p>}</AnimatePresence>
                </div>
                <i className="hw-homebar" aria-hidden="true" />
              </div>
            </div>
          </div>
          <div className="hw-jumps" role="group" aria-label={lang === 'ar' ? 'انتقل إلى شاشة' : 'Jump to a screen'}>
            {JUMPS.map(([id, ar, en, to]) => <button key={id} type="button" aria-pressed={screen.id === id} onClick={() => { touched.current = false; setQuery(''); reset(...to) }}>{lang === 'ar' ? ar : en}</button>)}
          </div>
        </div>
      </App.Provider>
    </MotionConfig>
  )
}
