import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { applyFilters, CATEGORIES, img, isFiltered, NO_FILTERS, PRODUCTS, STORIES, SUBS, SUPPLIERS } from './data.js'
import { useApp } from './app.js'
import { Badge, Icon, ProductCard, Rating, Row, Scroll, Verified, Bookmark } from './ui.jsx'

export function Header({ title }) {
  const { say, saved } = useApp()
  return (
    <div className="hw-header">
      <button type="button" className="hw-tool" aria-label="Saved items" onClick={() => say(saved.length ? `${saved.length} saved` : 'Nothing saved yet')}><Icon name="saved" size={22} /></button>
      <p>{title}</p>
      <button type="button" className="hw-tool hw-bell" aria-label="Notifications" onClick={() => say('You are up to date')}><Icon name="bell" size={22} /></button>
    </div>
  )
}

export function Search() {
  const { query, setQuery, sheet, say, filters } = useApp()
  return (
    <div className="hw-search" role="search">
      <Icon name="search" />
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products, and more..." aria-label="Search products" />
      <button type="button" className="hw-tool" aria-label="Search by photo" onClick={() => say('Search with a photo of the product')}><Icon name="camera" /></button>
      <button type="button" className="hw-tool" data-on={isFiltered(filters)} aria-label="Sort and filter" onClick={() => sheet('filter')}><Icon name="filter" /></button>
    </div>
  )
}

const Tabs = ({ items, value, onChange, label, className }) => (
  <Row className={`hw-tabs ${className ?? ''}`} role="group" aria-label={label}>
    {items.map(([id, text]) => <button key={id} type="button" aria-pressed={value === id} onClick={(e) => { onChange(id); e.currentTarget.scrollIntoView?.({ block: 'nearest', inline: 'nearest' }) }}>{text}</button>)}
  </Row>
)

function Featured() {
  const { go, setView } = useApp()
  return (
    <section className="hw-band">
      <div className="hw-band__head"><p>Featured Suppliers</p><button type="button" onClick={() => setView({ tab: 'suppliers' })}>See All</button></div>
      <Row className="hw-featured">
        {Object.values(SUPPLIERS).concat(Object.values(SUPPLIERS)).map((s, i) => (
          <button type="button" key={`${s.id}${i}`} onClick={() => go({ id: 'supplier', supplier: s.id })}>
            <img src={img(s.logo)} alt="" draggable="false" />
            <Rating value={s.rating} count={s.count} />
            <b>{s.name}</b>
            <span>{s.products} Products</span>
          </button>
        ))}
      </Row>
    </section>
  )
}

function SupplierCard({ s, index }) {
  const { go } = useApp()
  return (
    <motion.li className="hw-supplier" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.07 }}>
      <div className="hw-supplier__logo">
        <button type="button" aria-label={s.name} onClick={() => go({ id: 'supplier', supplier: s.id })}><img src={img(s.logo)} alt="" draggable="false" /></button>
        <span className="hw-supplier__ok"><Verified size={13} />Verified</span>
        <Bookmark id={s.id} label={s.name} />
      </div>
      <div className="hw-supplier__text">
        <p><span className="hw-badge hw-badge--violet">Textiles</span><Badge badge={s.badge} /></p>
        <Rating value={s.rating} count={s.count} />
        <button type="button" className="hw-supplier__name" onClick={() => go({ id: 'supplier', supplier: s.id })}>{s.name}</button>
        <p>{s.products} Products</p>
        <p className="hw-muted"><Icon name="pin" size={12} />{s.place}</p>
        <p className="hw-iso"><Icon name="medal" size={12} />{s.iso.join(' · ')}</p>
      </div>
    </motion.li>
  )
}

export function Empty() {
  const { go, filters, setFilters, query, setQuery } = useApp()
  return (
    <div className="hw-empty">
      <motion.button type="button" aria-label="Add a product request" whileHover={{ rotate: 90 }} whileTap={{ scale: 0.9 }} onClick={() => go({ id: 'source' })}><Icon name="plus" size={28} /></motion.button>
      <b>Start Sourcing Direct</b>
      <p>Add product specifications to receive custom quotes directly from verified suppliers.</p>
      {(query || isFiltered(filters)) && <button type="button" className="hw-empty__reset" onClick={() => { setFilters(NO_FILTERS); setQuery('') }}>Clear search and filters</button>}
    </div>
  )
}

export function Home() {
  const { view, setView, filters, query, go } = useApp()
  const { tab, category, sub } = view
  const list = applyFilters(filters, { sub, category, query })
  const text = query.trim().toLowerCase()
  const suppliers = Object.values(SUPPLIERS).filter((s) => (category === 'All' || category === 'Fashion & Textiles') && (!text || s.name.toLowerCase().includes(text) || list.some((p) => p.supplier === s.id)))
  const grid = (items) => <ul className="hw-grid">{items.map((item) => <ProductCard key={item.id} item={item} />)}</ul>
  return (
    <Scroll id="home" className="hw-home">
      <Header title="Welcome Back" />
      <Search />
      <Tabs className="hw-tabs--main" label="Show" items={[['suppliers', 'Suppliers'], ['products', 'Products']]} value={tab} onChange={(id) => setView({ tab: id })} />
      <Row className="hw-stories" role="group" aria-label="Supplier stories">
        {STORIES.map(([photo, supplier, tag], i) => <Story key={photo} index={i} photo={photo} supplier={supplier} tag={tag} />)}
      </Row>
      <Tabs label="Category" items={CATEGORIES.map((c) => [c, c])} value={category} onChange={(id) => setView({ category: id, sub: 'all' })} />
      <Tabs className="hw-tabs--sub" label="Subcategory" items={SUBS} value={sub} onChange={(id) => setView({ sub: id })} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={`${tab}${category}${sub}${filters.sort}`} initial={{ opacity: 0, x: tab === 'products' ? 30 : -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          {(tab === 'products' ? list : suppliers).length === 0 ? <Empty /> : tab === 'products' ? (
            <>
              {grid(list.slice(0, 4))}
              <Featured />
              {list.length > 4 && grid(list.slice(4))}
            </>
          ) : (
            <>
              <ul className="hw-suppliers">{suppliers.map((s, i) => <SupplierCard key={s.id} s={s} index={i} />)}</ul>
              <Featured />
            </>
          )}
        </motion.div>
      </AnimatePresence>
      <button type="button" className="hw-banner" onClick={() => go({ id: 'product', product: PRODUCTS[2].id })}><img src={img('banner')} alt="Let’s take a closer look" loading="lazy" draggable="false" /></button>
    </Scroll>
  )
}

function Story({ index, photo, supplier, tag }) {
  const { openStory, seen } = useApp()
  const name = SUPPLIERS[supplier].name
  return (
    <button type="button" className="hw-story" data-seen={seen.includes(index)} aria-label={`${name} story, ${tag}`} onClick={() => openStory(index)}>
      <motion.i whileTap={{ scale: 0.9 }}><img src={img(photo)} alt="" draggable="false" /></motion.i>
      <b>{SUPPLIERS[supplier].verified && <Verified size={12} />}<span>{name}</span></b>
      <small>{tag}</small>
    </button>
  )
}

/** Full-screen stories: tap a side to move, hold to pause, pull down to close. */
export function Stories({ start, onSeen, onClose }) {
  const { go } = useApp()
  const [at, setAt] = useState(start)
  const [held, setHeld] = useState(false)
  const [photo, supplier, tag] = STORIES[at]
  const step = (by) => {
    const to = at + by
    if (to >= STORIES.length) onClose()
    else setAt(Math.max(0, to))
  }
  useEffect(() => { onSeen(at) }, [at, onSeen])
  return (
    <motion.div className="hw-viewer" role="dialog" aria-label="Stories" initial={{ scale: 0.3, opacity: 0, y: -200 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.4, opacity: 0, y: -160 }} transition={{ type: 'spring', stiffness: 320, damping: 32 }}
      drag="y" dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.6 }} onDragEnd={(_, info) => { setHeld(false); if (info.offset.y > 100) onClose() }}
      onKeyDown={(e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}>
      <AnimatePresence initial={false}>
        <motion.img key={photo} src={img(photo)} alt="" draggable="false" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} />
      </AnimatePresence>
      <div className="hw-viewer__taps" onPointerDown={() => setHeld(true)} onPointerUp={() => setHeld(false)} onPointerCancel={() => setHeld(false)} onPointerLeave={() => setHeld(false)}>
        <button type="button" aria-label="Previous story" onClick={() => step(-1)} />
        <button type="button" aria-label="Next story" autoFocus onClick={() => step(1)} />
      </div>
      <div className="hw-viewer__bars" aria-hidden="true">
        {STORIES.map((_, i) => <i key={i} data-state={i < at ? 'done' : i === at ? 'now' : 'next'}>{i === at && <b key={at} style={{ animationPlayState: held ? 'paused' : 'running' }} onAnimationEnd={() => step(1)} />}</i>)}
      </div>
      <div className="hw-viewer__who">
        <button type="button" onClick={() => { onClose(); go({ id: 'supplier', supplier }) }}>
          <img src={img(SUPPLIERS[supplier].logo)} alt="" />
          <span><b><Verified size={14} />{SUPPLIERS[supplier].name}</b><small>23 h · {tag}</small></span>
        </button>
        <button type="button" aria-label="Close stories" onClick={onClose}><Icon name="close" /></button>
      </div>
    </motion.div>
  )
}
