import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EXTRAS, findProduct, img, PRAISE, PRODUCTS, REVIEWS, SUPPLIERS } from './data.js'
import { useApp } from './app.js'
import { Badge, Bookmark, Icon, ProductCard, Rating, Row, Scroll, SupplierPill, Toggle, Verified } from './ui.jsx'

export const Top = ({ supplier, title }) => {
  const { back, go } = useApp()
  return (
    <div className="hw-top">
      <button type="button" className="hw-tool" aria-label="Back" onClick={back}><Icon name="back" size={24} /></button>
      {title && <p>{title}</p>}
      {supplier && <button type="button" className="hw-tool" aria-label="Supplier settings" onClick={() => go({ id: 'settings', supplier })}><Icon name="gear" size={22} /></button>}
    </div>
  )
}

function Fold({ title, children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="hw-fold">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>{title}<motion.span animate={{ rotate: open ? 180 : 0 }}><Icon name="down" /></motion.span></button>
      <AnimatePresence initial={false}>
        {open && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}><div>{children}</div></motion.div>}
      </AnimatePresence>
    </div>
  )
}

function Reviews() {
  const { say } = useApp()
  const [votes, setVotes] = useState({})
  const [stars, setStars] = useState(0)
  const [tags, setTags] = useState([])
  const [text, setText] = useState('')
  const [mine, setMine] = useState(null)
  const list = mine ? [mine, ...REVIEWS] : REVIEWS
  const send = (e) => {
    e.preventDefault()
    if (!stars) return say('Choose a star rating first')
    setMine({ who: 'You', text: text.trim() || tags.join(', ') || `${stars} stars`, up: 0, down: 0 })
    setText('')
    return say('Review posted')
  }
  return (
    <section className="hw-reviews">
      <div className="hw-band__head"><p>Reviews</p><button type="button" onClick={() => say('326 reviews')}>See All (326)</button></div>
      <Rating value={4.2} count={1200} />
      <ul>
        {list.map((r) => (
          <motion.li key={r.who} initial={r === mine ? { opacity: 0, y: -14 } : false} animate={{ opacity: 1, y: 0 }}>
            <p><Icon name="user" size={18} /><b>{r.who}</b>{r.verified && <small>Verified Review</small>}</p>
            <p>{r.text}</p>
            <p className="hw-votes">
              {['up', 'down'].map((way) => {
                const on = votes[r.who] === way
                return <button key={way} type="button" aria-pressed={on} onClick={() => setVotes({ ...votes, [r.who]: on ? null : way })}><span data-way={way}><Icon name="thumb" size={14} fill={on} /></span>{way === 'up' ? 'Helpful' : 'Not Helpful'} {r[way] + (on ? 1 : 0)}</button>
              })}
            </p>
          </motion.li>
        ))}
      </ul>
      {!mine && (
        <form onSubmit={send}>
          <div className="hw-write">
            <label><input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a review" aria-label="Write a review" maxLength={120} /><button type="submit" aria-label="Post review"><Icon name="send" size={16} /></button></label>
            <div role="group" aria-label="Your rating">
              {[1, 2, 3, 4, 5].map((n) => <motion.button key={n} type="button" whileTap={{ scale: 1.5 }} aria-pressed={n <= stars} aria-label={`${n} stars`} onClick={() => setStars(n)}><Icon name="star" size={17} fill /></motion.button>)}
            </div>
          </div>
          <Row className="hw-praise">{PRAISE.map((p) => <button key={p} type="button" aria-pressed={tags.includes(p)} onClick={() => setTags(tags.includes(p) ? tags.filter((x) => x !== p) : [...tags, p])}>{p}</button>)}</Row>
        </form>
      )}
    </section>
  )
}

const Certificates = ({ iso }) => (
  <section className="hw-certs" data-section="certs">
    <p className="hw-h">Certifications &amp; Compliance</p>
    {iso.map((code) => (
      <motion.div key={code} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.4 }}>
        <span className="hw-badge hw-badge--green"><Icon name="check" size={12} />Authenticated Worldwide</span>
        <p><Icon name="medal" size={18} /><b>{code}</b></p>
        <p>{code.includes('14001') ? 'Environmental Management System' : 'Quality Management System'}</p>
        <p className="hw-muted">Issued: Aug, 2018</p>
        <p className="hw-valid"><Icon name="check" size={15} />Valid</p>
      </motion.div>
    ))}
  </section>
)

function Picks({ title, supplier, ids }) {
  const { go } = useApp()
  return (
    <section className="hw-band">
      <div className="hw-band__head"><p>{title}</p><button type="button" onClick={() => go({ id: 'fabrics', supplier })}>See All</button></div>
      <Row className="hw-picks">
        {ids.map(findProduct).map((p) => (
          <button type="button" key={p.id} onClick={() => go({ id: 'product', product: p.id })}>
            <img src={img(p.image)} alt="" loading="lazy" draggable="false" />
            <Rating value={p.rating} count={p.count} />
            <b>{p.name}</b>
            <span><b>${p.price.toFixed(2)}</b> / {p.unit}</span>
          </button>
        ))}
      </Row>
    </section>
  )
}

const VIEWS = [{ scale: 1, x: '0%', y: '0%' }, { scale: 1.8, x: '18%', y: '12%' }, { scale: 2.6, x: '-30%', y: '-24%' }]

export function Product({ id }) {
  const { add, cart, say, sent, send, screen } = useApp()
  const p = findProduct(id)
  const s = SUPPLIERS[p.supplier]
  const [shot, setShot] = useState(0)
  const moved = useRef(false)
  const turn = (by) => setShot((shot + by + VIEWS.length) % VIEWS.length)
  const inquiry = sent.includes(`inquiry:${id}`)
  const sample = sent.includes(`sample:${id}`)
  return (
    <Scroll id={screen.key} className="hw-product">
      <div className="hw-hero">
        <motion.button type="button" className="hw-hero__shot" aria-label={`${p.name}, photo ${shot + 1} of ${VIEWS.length}. Next photo`}
          onPanStart={() => { moved.current = true }} onPanEnd={(_, info) => { if (Math.abs(info.offset.x) > 30) turn(info.offset.x < 0 ? 1 : -1); setTimeout(() => { moved.current = false }) }}
          onClick={() => { if (!moved.current) turn(1) }}>
          <motion.img src={img(p.image)} alt="" draggable="false" initial={false} animate={VIEWS[shot]} transition={{ type: 'spring', stiffness: 160, damping: 26 }} />
        </motion.button>
        <Top supplier={p.supplier} />
        <div className="hw-hero__dots">{VIEWS.map((_, i) => <button key={i} type="button" aria-label={`Photo ${i + 1}`} aria-current={i === shot} onClick={() => setShot(i)} />)}</div>
      </div>
      <div className="hw-info">
        <p className="hw-info__tags"><span className="hw-badge hw-badge--violet">Textiles</span>{p.badge && <Badge badge={p.badge} />}</p>
        <Bookmark id={p.id} label={p.name} />
        {p.cert && <p className="hw-cert"><Icon name="medal" size={18} />{p.cert}</p>}
        <p className="hw-info__name">{p.name}</p>
        <p className="hw-price hw-price--big"><b>${p.price.toFixed(2)}</b> / {p.unit}</p>
        {p.custom && <p className="hw-muted"><Icon name="info" size={14} />Customizations may affect the final price.</p>}
        <SupplierPill id={p.supplier} />
        <p className="hw-muted"><Icon name="pin" size={14} />{s.place}</p>
        <div className="hw-info__actions">
          <motion.button type="button" className="hw-line" data-on={inquiry} whileTap={{ scale: 0.95 }} onClick={() => send(`inquiry:${id}`, `Inquiry sent to ${s.name}`)}>{inquiry ? <><Icon name="check" size={15} />Inquiry sent</> : 'Send Inquiry'}</motion.button>
          <motion.button type="button" className="hw-line" data-on={sample} disabled={!p.sample} whileTap={{ scale: 0.95 }} onClick={() => send(`sample:${id}`, 'Sample requested')}>{sample ? <><Icon name="check" size={15} />Requested</> : 'Request Sample'}</motion.button>
          <button type="button" className="hw-dark" aria-label={`Chat with ${s.name}`} onClick={() => say(`Chat with ${s.name}`)}><Icon name="chat" size={18} /></button>
        </div>
        {!p.out && <motion.button type="button" className="hw-main hw-main--small" whileTap={{ scale: 0.97 }} onClick={() => add(p)}>{cart[p.id] ? `In cart · ${cart[p.id]} · Add one more` : 'Add to Cart'}</motion.button>}
        <Fold title="Description"><p>{p.name} from {s.name}, {s.place}. Minimum order {p.moq} {p.unit}s.</p></Fold>
        <Fold title="Specifications">
          <dl>
            <div><dt>Minimum order</dt><dd>{p.moq} {p.unit}s</dd></div>
            <div><dt>Customizable</dt><dd>{p.custom ? 'Yes' : 'No'}</dd></div>
            <div><dt>Samples</dt><dd>{p.sample ? 'Available' : 'Not available'}</dd></div>
            <div><dt>Ships to Egypt</dt><dd>{p.egypt ? 'Yes' : 'No'}</dd></div>
          </dl>
        </Fold>
      </div>
      <Reviews />
      <Picks title={`Top Picks of ${s.name}`} supplier={p.supplier} ids={(p.supplier === 'katia' ? ['rib', 'woven', 'leather', 'knit'] : PRODUCTS.filter((x) => x.supplier === p.supplier).map((x) => x.id)).filter((x) => x !== id)} />
      <Certificates iso={s.iso} />
    </Scroll>
  )
}

export function Supplier({ id }) {
  const { saved, followed, follow, say, go, screen } = useApp()
  const s = SUPPLIERS[id]
  const root = useRef(null)
  const [tab, setTab] = useState('overview')
  const on = followed.includes(id)
  const stats = [['Rating', <><Icon name="star" size={14} fill />{s.rating}</>], s.followers && ['Followers', s.followers], ['Products', s.products]].filter(Boolean)
  const jump = (to) => {
    setTab(to)
    const scroller = root.current.closest('.hw-scroll')
    const el = root.current.querySelector(`[data-section="${to}"]`)
    scroller.scrollTo({ top: el.offsetTop - 50, behavior: 'smooth' })
  }
  return (
    <Scroll id={screen.key} className="hw-profile">
      <div ref={root}>
        <Top supplier={id} />
        <img className="hw-profile__cover" src={img(s.cover)} alt="" draggable="false" />
        <motion.div className="hw-profile__logo" initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.15 }}><img src={img(s.logo)} alt="" /><Verified size={26} /></motion.div>
        <div className="hw-profile__mark" data-on={saved.includes(id)}><Bookmark id={id} label={s.name} /></div>
        <p className="hw-profile__name">{s.name}</p>
        <dl className="hw-stats">{stats.map(([label, value]) => <div key={label}><dd>{value}</dd><dt>{label}</dt></div>)}</dl>
        <div className="hw-profile__actions">
          <motion.button type="button" className="hw-line" data-on={on} aria-pressed={on} whileTap={{ scale: 0.96 }} onClick={() => follow(id)}>{on ? <><Icon name="check" size={15} />Following</> : '+ Follow'}</motion.button>
          <button type="button" className="hw-dark" aria-label={`Chat with ${s.name}`} onClick={() => say(`Chat with ${s.name}`)}><Icon name="chat" size={18} /></button>
        </div>
        <Row className="hw-tabs hw-tabs--stick" role="group" aria-label="Profile sections">
          {[['overview', 'Overview'], ['products', 'Our Products'], ['certs', 'Certifications & Compliance']].map(([key, text]) => <button key={key} type="button" aria-pressed={tab === key} onClick={() => jump(key)}>{text}</button>)}
        </Row>
        <section className="hw-overview" data-section="overview">
          <p className="hw-h">Overview</p>
          <p><Icon name="pin" size={15} />{s.place}</p>
          <p><Icon name="medal" size={15} />{s.iso.join(' · ')}</p>
          <p>{s.about}</p>
          <dl>{s.facts.map(([icon, label, value]) => <div key={label}><dt><Icon name={icon} size={15} />{label}</dt><dd>{value}</dd></div>)}</dl>
        </section>
        <section data-section="products">
          <div className="hw-band__head hw-pad"><p>Our Products</p><button type="button" onClick={() => go({ id: 'fabrics', supplier: id })}>See All</button></div>
          <ul className="hw-grid">{PRODUCTS.filter((p) => p.supplier === id).slice(id === 'katia' ? 1 : 0, id === 'katia' ? 3 : 2).map((p) => <ProductCard key={p.id} item={p} />)}</ul>
        </section>
        <Certificates iso={s.iso} />
        <Reviews />
      </div>
    </Scroll>
  )
}

/** A supplier's whole range. */
export function Range({ id }) {
  const { screen } = useApp()
  const s = SUPPLIERS[id]
  const subs = id === 'katia' ? [['all', 'All'], ['fabric', 'Fabrics']] : [['all', 'All'], ['apparel', 'Apparel'], ['accessory', 'Accessories']]
  const [sub, setSub] = useState('all')
  const list = PRODUCTS.filter((p) => p.supplier === id && (sub === 'all' || p.sub === sub))
  return (
    <Scroll id={screen.key} className="hw-range">
      <Top supplier={id} />
      <Row className="hw-tabs" role="group" aria-label="Range">{subs.map(([key, text]) => <button key={key} type="button" aria-pressed={sub === key} onClick={() => setSub(key)}>{text}</button>)}</Row>
      <div className="hw-pad">
        <p className="hw-h">{id === 'katia' ? 'Fabrics' : 'Products'}</p>
        <p className="hw-muted">{id === 'katia' ? 'Quality textiles from Katia Fabrics: textured knits and versatile fabrics for fashion, apparel and creative projects.' : `The range of ${s.name}.`}</p>
      </div>
      <ul className="hw-grid" key={sub}>{list.slice(0, 4).map((p) => <ProductCard key={p.id} item={p} />)}</ul>
      {id === 'katia' && <Picks title="Recently Added" supplier={id} ids={EXTRAS.slice(2).map((p) => p.id).concat('autumn')} />}
      {list.length > 4 && <ul className="hw-grid">{list.slice(4).map((p) => <ProductCard key={p.id} item={p} />)}</ul>}
    </Scroll>
  )
}

const SETTINGS = [
  ['Updates & Alerts', [['updates', 'Supplier updates', 'New collections and announcements'], ['products', 'New product alerts', 'When NAME adds new products'], ['price', 'Price & offer alerts', 'Discounts and bulk pricing changes'], ['stock', 'Back in stock alerts', 'When a followed product is restocked']]],
  ['Messages', [['orders', 'Order & inquiry updates', 'Status changes on your orders and inquiries'], ['mute', 'Mute this supplier', 'Silence all activity from NAME']]],
]

export function Settings({ id }) {
  const { prefs, setPref, sheet, screen } = useApp()
  const name = SUPPLIERS[id].name
  return (
    <Scroll id={screen.key} className="hw-settings">
      <Top />
      <div className="hw-pad">
        <p className="hw-title">Supplier Settings</p>
        {SETTINGS.map(([head, rows]) => (
          <section key={head}>
            <p className="hw-h">{head}</p>
            {rows.map(([key, label, hint]) => (
              <div className="hw-pref" key={key}>
                <p><b>{label}</b><span>{hint.replace('NAME', name)}</span></p>
                <Toggle on={prefs[`${id}.${key}`] ?? ['updates', 'products', 'price'].includes(key)} label={label} onChange={(v) => setPref(`${id}.${key}`, v)} />
              </div>
            ))}
          </section>
        ))}
        <p className="hw-h">More</p>
        <button type="button" className="hw-more" onClick={() => sheet('share', id)}><Icon name="share" size={17} />Share supplier profile</button>
        <button type="button" className="hw-more hw-more--red" onClick={() => sheet('report', id)}><Icon name="flag" size={17} />Report supplier</button>
      </div>
    </Scroll>
  )
}

export function Source() {
  const { back, say } = useApp()
  const [done, setDone] = useState(false)
  return (
    <div className="hw-source">
      <Top />
      <div className="hw-empty">
        <motion.button type="button" aria-label="Add specifications" data-done={done} animate={{ rotate: done ? 360 : 0 }} whileTap={{ scale: 0.9 }} onClick={() => { if (done) back(); else { setDone(true); say('Request saved') } }}><Icon name={done ? 'check' : 'plus'} size={28} /></motion.button>
        <b>Start Sourcing Direct</b>
        <p>Add product specifications to receive custom quotes directly from verified suppliers.</p>
      </div>
    </div>
  )
}

