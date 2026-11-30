import { useEffect, useRef } from 'react'
import { motion, useDragControls } from 'motion/react'
import { useApp } from './app.js'
import { img, SUPPLIERS } from './data.js'

const PATHS = {
  back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', down: 'M5 9l7 7 7-7', arrow: 'M4 12h16M14 6l6 6-6 6', close: 'M6 6l12 12M18 6L6 18',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM16.2 16.2L21 21',
  camera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 10a3.5 3.5 0 100 7 3.5 3.5 0 000-7z',
  filter: 'M3 8h10M18 8h3M3 16h4M12 16h9M15.5 5.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM9.5 13.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z',
  bookmark: 'M7 4h10v16l-5-4-5 4z', saved: 'M9 3h10v14M5 7h10v14l-5-4-5 4z',
  bell: 'M6 17V11a6 6 0 1112 0v6l2 1H4zM10 21h4',
  home: 'M4 11l8-7 8 7v9H4zM12 14v3', cart: 'M3 4h3l2 12h11l2-9H7M10 20h.01M17 20h.01', plus: 'M12 5v14M5 12h14',
  mail: 'M4 6h16v12H4zM4 8l8 6 8-6', user: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7.500a3 3 0 100 6 3 3 0 000-6zM6.500 18.500c1-3 10-3 11 0',
  check: 'M4 13l5 5L20 7', star: 'M12 3l2.700 5.800 6.300.7-4.700 4.300 1.300 6.200L12 16.900 6.400 20l1.300-6.200L3 9.500l6.300-.7z',
  pin: 'M12 3a7 7 0 017 7c0 5-7 11-7 11s-7-6-7-11a7 7 0 017-7zM12 8a2 2 0 100 4 2 2 0 000-4z',
  medal: 'M12 3a8 8 0 100 16 8 8 0 000-16zM12 8a3 3 0 100 6 3 3 0 000-6zM8 18l-1 4 5-2 5 2-1-4',
  chat: 'M4 5h16v12H9l-5 4zM8 11h.01M12 11h.01M16 11h.01', send: 'M4 12l16-8-6 16-2-7z',
  gear: 'M12 9a3 3 0 100 6 3 3 0 000-6zM12 3l2 3 4-.5.500 4 3 2.500-3 2.500-.5 4-4-.5-2 3-2-3-4 .5-.5-4-3-2.500 3-2.500.5-4 4 .5z',
  box: 'M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10', gauge: 'M4 18a8 8 0 1116 0M12 18l4-5', clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2', truck: 'M3 6h11v11H3zM14 10h4l3 3v4h-7M7 19h.01M17 19h.01',
  trend: 'M3 17l6-6 4 4 8-8M15 7h6v6', percent: 'M12 3a9 9 0 100 18 9 9 0 000-18zM9 15l6-6M9 9h.01M15 15h.01', info: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v6M12 7h.01',
  thumb: 'M7 11v9H4v-9zM7 11l4-8c2 0 3 1 2.500 3L13 9h6c1 0 2 1 1.700 2.200L19 19c-.3.700-1 1-1.700 1H7', share: 'M4 13v7h16v-7M12 15V4M8 8l4-4 4 4', flag: 'M5 21V4h13l-3 4.500L18 13H5',
  link: 'M9 15l6-6M8 11l-3 3a3.500 3.500 0 005 5l3-3M16 13l3-3a3.500 3.500 0 00-5-5l-3 3', play: 'M8 5l11 7-11 7z', eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7zM12 9a3 3 0 100 6 3 3 0 000-6z',
}

export const Icon = ({ name, size = 20, fill }) => (
  <svg className="hw-icon" width={size} height={size} viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={PATHS[name]} />
  </svg>
)

export const Verified = ({ size = 16 }) => (
  <svg className="hw-verified" width={size} height={size} viewBox="0 0 24 24" role="img" aria-label="Verified">
    <path fill="currentColor" d="M12 1.500l2.600 2.100 3.300-.2.9 3.200 2.800 1.800-1.200 3.100 1.200 3.100-2.800 1.800-.9 3.200-3.300-.2L12 21.500l-2.600-2.100-3.300.2-.9-3.200-2.800-1.800 1.200-3.100-1.200-3.100 2.800-1.800.9-3.200 3.300.2z" />
    <path fill="none" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" d="M8 11.800l2.800 2.800 5.200-5.400" />
  </svg>
)

export const Rating = ({ value, count }) => (
  <p className="hw-rating"><Icon name="star" size={14} fill /><b>{value}</b><span>({count})</span></p>
)

const BADGE_ICONS = { 'Customizable': 'check', 'Multiple Patterns': 'check', 'Private Label': 'check', 'Custom Printing': 'check', 'Featured Supplier': 'check', 'Fast Response': 'clock', 'Trending': 'trend', 'New Drop': 'trend', 'Special Offers': 'percent' }
export const Badge = ({ badge: [tone, label] }) => <span className={`hw-badge hw-badge--${tone}`}><Icon name={BADGE_ICONS[label] ?? 'check'} size={12} />{label}</span>

export function Bookmark({ id, label }) {
  const { saved, save } = useApp()
  const on = saved.includes(id)
  return (
    <motion.button type="button" className="hw-mark" aria-pressed={on} aria-label={`Save ${label}`} whileTap={{ scale: 0.8 }} onClick={() => save(id)}>
      <motion.span key={String(on)} initial={{ scale: 0.6 }} animate={{ scale: 1 }}><Icon name="bookmark" size={15} fill={on} /></motion.span>
    </motion.button>
  )
}

export const SupplierPill = ({ id }) => {
  const { go } = useApp()
  return (
    <button type="button" className="hw-pill" onClick={() => go({ id: 'supplier', supplier: id })}>
      {SUPPLIERS[id].verified && <Verified size={13} />}
      <span>{SUPPLIERS[id].name}</span><Icon name="next" size={11} />
    </button>
  )
}

export function ProductCard({ item }) {
  const { go, add, cart, say } = useApp()
  const added = cart[item.id]
  return (
    <li className="hw-card">
      <div className="hw-card__shot">
        <button type="button" className="hw-card__open" aria-label={item.name} onClick={() => go({ id: 'product', product: item.id })}>
          <img src={img(item.image)} alt="" loading="lazy" draggable="false" />
          {item.video && <i className="hw-play" aria-hidden="true"><Icon name="play" size={16} fill /></i>}
        </button>
        {item.badge && <Badge badge={item.badge} />}
        <Bookmark id={item.id} label={item.name} />
      </div>
      <div className="hw-card__text">
        <SupplierPill id={item.supplier} />
        <Rating value={item.rating} count={item.count} />
        <p className="hw-card__name">{item.name}</p>
        <p className="hw-price"><b>${item.price.toFixed(2)}</b> / {item.unit}</p>
        <p className="hw-muted">MOQ {item.moq} {item.unit}</p>
        <p className="hw-note">{item.note}</p>
        <div className="hw-card__actions">
          {item.out ? <button type="button" className="hw-line hw-line--out" onClick={() => say('We will tell you when it is back')}>Out of Stock</button> : (
            <motion.button type="button" className="hw-line" data-on={Boolean(added)} whileTap={{ scale: 0.94 }} onClick={() => add(item)}>
              {added ? <><Icon name="check" size={13} />In cart · {added}</> : 'Add to Cart'}
            </motion.button>
          )}
          <button type="button" className="hw-dark" aria-label={`Send an inquiry about ${item.name}`} onClick={() => go({ id: 'product', product: item.id })}><Icon name="mail" size={15} /></button>
        </div>
      </div>
    </li>
  )
}

export const Toggle = ({ on, label, onChange }) => (
  <button type="button" role="switch" aria-checked={on} aria-label={label} className="hw-toggle" onClick={() => onChange(!on)}>
    <motion.i animate={{ x: on ? 16 : 0 }} initial={false} transition={{ type: 'spring', stiffness: 600, damping: 34 }} />
  </button>
)

/** Lets a mouse drag a sideways row, as a finger does. */
export function Row({ className, children, ...rest }) {
  const drag = useRef(null)
  return (
    <div
      {...rest}
      className={`hw-row ${className ?? ''}`}
      onPointerDown={(e) => { if (e.pointerType === 'mouse') drag.current = { x: e.clientX, from: e.currentTarget.scrollLeft, moved: false } }}
      onPointerMove={(e) => {
        const d = drag.current
        if (!d || !e.buttons) return
        const by = e.clientX - d.x
        if (Math.abs(by) > 5) d.moved = true
        if (d.moved) e.currentTarget.scrollLeft = d.from - by * (e.currentTarget.offsetWidth / e.currentTarget.getBoundingClientRect().width)
      }}
      onClickCapture={(e) => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation() } drag.current = null }}
    >
      {children}
    </div>
  )
}

/** A scrolling screen that returns to where it was left. */
export function Scroll({ id, className, children }) {
  const { memory } = useApp()
  const ref = useRef(null)
  useEffect(() => { ref.current.scrollTop = memory.current[id] ?? 0 }, [id, memory])
  return (
    <div ref={ref} className={`hw-scroll ${className ?? ''}`} data-lenis-prevent="" tabIndex={-1} onScroll={(e) => { memory.current[id] = e.currentTarget.scrollTop }}>
      {children}
    </div>
  )
}

/** A bottom sheet: closed by its backdrop, Escape, or by pulling its handle down. */
export function Sheet({ title, onClose, children }) {
  const drag = useDragControls()
  const ref = useRef(null)
  useEffect(() => {
    const from = document.activeElement
    ref.current.focus({ preventScroll: true })
    return () => { if (from?.isConnected) from.focus({ preventScroll: true }) }
  }, [])
  return (
    <div className="hw-sheet" onKeyDown={(e) => { if (e.key === 'Escape') onClose() }}>
      <motion.div className="hw-sheet__shade" aria-hidden="true" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      <motion.div
        className="hw-sheet__panel" role="dialog" aria-label={title} ref={ref} tabIndex={-1}
        initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 380, damping: 38 }}
        drag="y" dragListener={false} dragControls={drag} dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.7 }}
        onDragEnd={(_, info) => { if (info.offset.y > 90 || info.velocity.y > 500) onClose() }}
      >
        <div className="hw-sheet__grip" onPointerDown={(e) => drag.start(e)}>
          <i aria-hidden="true" />
          <p>{title}</p>
          <button type="button" aria-label="Close" onPointerDown={(e) => e.stopPropagation()} onClick={onClose}><Icon name="close" size={18} /></button>
        </div>
        <div className="hw-sheet__body" data-lenis-prevent="">{children}</div>
      </motion.div>
    </div>
  )
}
