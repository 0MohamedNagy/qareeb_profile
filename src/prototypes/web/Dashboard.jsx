import { useEffect, useId, useRef, useState } from 'react'
import BrowserFrame, { Logo } from './BrowserFrame.jsx'
import CourierMap from './CourierMap.jsx'
import SalesChart from './SalesChart.jsx'
import { Goods } from './art.jsx'
import { GOODS, words } from './data.js'
import Icon from './Icon.jsx'
import './dashboard.css'

// Today's orders, newest first. `step`: 0 new, 1 packing, 2 on the way, 3 delivered.
const ORDERS = [
  { id: 2417, shop: ['سوبر ماركت النخيل', 'Al Nakheel Supermarket'], area: ['المعادي', 'Maadi'], cartons: 7, total: 3940, step: 0, time: '9:32' },
  { id: 2416, shop: ['بقالة الأمانة', 'Al Amana Grocery'], area: ['طرة', 'Tora'], cartons: 3, total: 1495, step: 0, time: '9:18' },
  { id: 2415, shop: ['ماركت الياسمين', 'Al Yasmin Market'], area: ['المقطم', 'Mokattam'], cartons: 12, total: 6280, step: 1, time: '8:55' },
  { id: 2414, shop: ['تموينات الصفا', 'Al Safa Provisions'], area: ['دار السلام', 'Dar El Salam'], cartons: 5, total: 2310, step: 1, time: '8:40' },
  { id: 2412, shop: ['سوبر ماركت الندى', 'Al Nada Supermarket'], area: ['حلوان', 'Helwan'], cartons: 9, total: 4875, step: 2, time: '8:05', courier: 'mahmoud' },
  { id: 2409, shop: ['بقالة الوفاء', 'Al Wafa Grocery'], area: ['البساتين', 'Basatin'], cartons: 4, total: 1180, step: 3, time: '7:45', courier: 'karim' },
  { id: 2407, shop: ['ميني ماركت البركة', 'Al Baraka Market'], area: ['المعادي', 'Maadi'], cartons: 5, total: 2140, step: 2, time: '7:30', courier: 'ahmed' },
]

const INCOMING = { id: 2418, shop: ['ميني ماركت البركة', 'Al Baraka Market'], area: ['المعادي', 'Maadi'], cartons: 4, total: 2300, step: 0, time: '9:41' }

const COURIERS = [
  { id: 'ahmed', name: ['أحمد سمير', 'Ahmed Samir'], initial: ['أ', 'A'], area: ['المعادي', 'Maadi'], done: 2, hue: '#0f6b57' },
  { id: 'mahmoud', name: ['محمود فتحي', 'Mahmoud Fathy'], initial: ['م', 'M'], area: ['حلوان', 'Helwan'], done: 1, hue: '#1f5f9e' },
  { id: 'karim', name: ['كريم عبد الله', 'Karim Abdallah'], initial: ['ك', 'K'], area: ['البساتين', 'Basatin'], done: 2, hue: '#8a4b00' },
  { id: 'yasser', name: ['ياسر نبيل', 'Yasser Nabil'], initial: ['ي', 'Y'], area: ['المقطم', 'Mokattam'], done: 3, hue: '#6a3f9c' },
]

// Full days from 17 to 29 November; today is added from the orders above.
const HISTORY = [31400, 29850, 33600, 21200, 36900, 34100, 33150, 30700, 35450, 38100, 22600, 39800, 37200]
const SAME_TIME_LAST_WEEK = 19850
const WEEK = [['الثلاثاء', 'Tue'], ['الأربعاء', 'Wed'], ['الخميس', 'Thu'], ['الجمعة', 'Fri'], ['السبت', 'Sat'], ['الأحد', 'Sun'], ['الاثنين', 'Mon']]
const ARRIVES_AFTER = 2600

export default function Dashboard({ lang = 'ar', accent, name }) {
  const { t, number, money, code, cartons } = words(lang)
  const pair = ([ar, en]) => t(ar, en)
  const brand = name || t('جملة', 'Gomla')
  const ids = useId()
  const [view, setView] = useState('home')
  const [orders, setOrders] = useState(ORDERS)
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [range, setRange] = useState(7)
  const [asTable, setAsTable] = useState(false)
  const [supplied, setSupplied] = useState([])
  const [hidden, setHidden] = useState([])
  const [lowOnly, setLowOnly] = useState(false)
  const [toast, setToast] = useState(null)
  const app = useRef(null)
  const main = useRef(null)
  const heading = useRef(null)
  const moved = useRef(false)

  // One order arrives shortly after the dashboard first comes into view.
  useEffect(() => {
    let timer
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      seen.disconnect()
      timer = setTimeout(() => {
        setOrders((old) => (old.some((o) => o.id === INCOMING.id) ? old : [{ ...INCOMING, fresh: true }, ...old]))
        setToast({ key: 'new', kind: 'new' })
      }, ARRIVES_AFTER)
    }, { threshold: 0.35 })
    seen.observe(app.current)
    return () => {
      seen.disconnect()
      clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), toast.kind === 'new' ? 7000 : 4000)
    return () => clearTimeout(timer)
  }, [toast])

  // A control that changed the view may have left the screen: hand focus to the new heading.
  useEffect(() => {
    if (!moved.current) return
    moved.current = false
    heading.current?.focus({ preventScroll: true })
  }, [view])

  const go = (next, status = 'all') => {
    setFilter(status)
    setQuery('')
    main.current?.scrollTo({ top: 0 })
    if (next !== view) moved.current = true
    setView(next)
  }

  const statuses = [t('جديد', 'New'), t('قيد التجهيز', 'Packing'), t('في الطريق', 'On the way'), t('تم التسليم', 'Delivered')]
  const actions = [t('ابدأ التجهيز', 'Start packing'), t('أرسل مع المندوب', 'Send out'), t('أكّد التسليم', 'Mark delivered')]
  const couriers = COURIERS.map((c) => {
    const mine = orders.filter((o) => o.courier === c.id)
    const active = mine.filter((o) => o.step === 2)
    const delivered = mine.filter((o) => o.step === 3)
    return { ...c, name: pair(c.name), initial: pair(c.initial), area: pair(c.area), mine: active, active: active.length > 0, delivered: c.done + delivered.length }
  })
  const sales = orders.reduce((sum, o) => sum + o.total, 0)
  const fresh = orders.filter((o) => o.step === 0).length
  const waiting = orders.filter((o) => o.step < 2).length
  const road = orders.filter((o) => o.step === 2).length
  const delta = Math.round(((sales - SAME_TIME_LAST_WEEK) / SAME_TIME_LAST_WEEK) * 100)
  const goods = GOODS.map((g) => ({ ...g, name: t(g.ar, g.en), pack: t(g.packAr, g.packEn), low: g.stock < g.min }))
  const low = goods.filter((g) => g.low).sort((a, b) => a.stock / a.min - b.stock / b.min)
  const unsupplied = low.filter((g) => !supplied.includes(g.id)).length
  const days = [...HISTORY, sales].map((value, i) => {
    const week = pair(WEEK[i % 7])
    return { value, week, date: 17 + i, full: t(`${week} ${17 + i} نوفمبر`, `${week} ${17 + i} Nov`) }
  }).slice(-range)

  const send = (order, courierId) => {
    // Chosen by hand, else the area's own courier, else whoever carries the least.
    const local = couriers.find((c) => c.area === pair(order.area))
    const free = [...couriers].sort((a, b) => a.mine.filter((o) => o.step === 2).length - b.mine.filter((o) => o.step === 2).length)[0]
    const courier = couriers.find((c) => c.id === courierId) ?? local ?? free
    setOrders((old) => old.map((o) => (o.id === order.id ? { ...o, step: 2, courier: courier.id, fresh: false } : o)))
    setToast({ key: `${order.id}-2`, text: t(`خرج الطلب ${code(order.id)} مع ${courier.name}`, `Order ${code(order.id)} left with ${courier.name}`) })
  }
  const advance = (order, button) => {
    // A filtered list drops the row, so keep the keyboard on the filters.
    if (view === 'orders' && filter !== 'all') button.closest('.db-main').querySelector('.db-seg [aria-pressed="true"]')?.focus({ preventScroll: true })
    if (order.step === 1) return send(order)
    const step = order.step + 1
    setOrders((old) => old.map((o) => (o.id === order.id ? { ...o, step, fresh: false } : o)))
    setToast({
      key: `${order.id}-${step}`,
      text: step === 1 ? t(`بدأ تجهيز الطلب ${code(order.id)}`, `Packing order ${code(order.id)}`) : t(`تم تسليم الطلب ${code(order.id)}`, `Order ${code(order.id)} delivered`),
    })
  }
  const supply = (item) => {
    if (supplied.includes(item.id)) return
    setSupplied((old) => [...old, item.id])
    setToast({ key: `s-${item.id}`, text: t(`أُرسل طلب توريد: ${item.name}`, `Restock requested: ${item.name}`) })
  }

  const table = (rows, caption) => (
    <table className="db-table" role="table">
      <caption className="wb-sr">{caption}</caption>
      <thead role="rowgroup">
        <tr role="row">
          {[t('الطلب', 'Order'), t('المحل', 'Shop'), t('الإجمالي', 'Total'), t('الحالة', 'Status'), t('الإجراء', 'Action')].map((head) => <th key={head} role="columnheader" scope="col">{head}</th>)}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((order) => {
          const courier = couriers.find((c) => c.id === order.courier)
          return (
            <tr key={order.id} role="row" className={order.fresh ? 'is-fresh' : undefined}>
              <td role="cell" className="db-table__id"><b>{code(order.id)}</b><small>{order.time}</small></td>
              <td role="cell" className="db-table__shop"><b>{pair(order.shop)}</b><small>{pair(order.area)} · {cartons(order.cartons)}</small></td>
              <td role="cell" className="db-table__sum"><b>{money(order.total)}</b></td>
              <td role="cell" className="db-table__state">
                <span className="db-chip" data-step={order.step} key={order.step}>{statuses[order.step]}</span>
                {courier && <small>{courier.name}</small>}
              </td>
              <td role="cell" className="db-table__act">
                <button type="button" className={order.step === 0 ? 'wb-btn' : 'wb-btn wb-btn--line'} aria-disabled={order.step === 3 || undefined}
                  aria-label={`${order.step === 3 ? t('مكتمل', 'Complete') : actions[order.step]}: ${t('طلب', 'order')} ${code(order.id)}`}
                  onClick={(e) => order.step < 3 && advance(order, e.currentTarget)}>
                  {order.step === 3 ? <><Icon name="check" />{t('مكتمل', 'Complete')}</> : actions[order.step]}
                </button>
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )

  const supplyButton = (item) => {
    const done = supplied.includes(item.id)
    return (
      <button type="button" className="wb-btn wb-btn--line db-supply" aria-disabled={done || undefined}
        aria-label={`${done ? t('يصل الأربعاء', 'Due Wed') : t('اطلب توريد', 'Restock')}: ${item.name}`} onClick={() => supply(item)}>
        {done ? <><Icon name="check" />{t('يصل الأربعاء', 'Due Wed')}</> : t('اطلب توريد', 'Restock')}
      </button>
    )
  }

  const meter = (item) => (
    <div className="db-meter" data-low={item.low} role="meter" aria-label={`${t('مخزون', 'Stock of')} ${item.name}`} aria-valuemin={0} aria-valuemax={item.min * 3}
      aria-valuenow={Math.min(item.stock, item.min * 3)} aria-valuetext={t(`${item.stock}، والحد الأدنى ${item.min}`, `${item.stock}, minimum ${item.min}`)}>
      <i style={{ width: `${Math.min(100, (item.stock / (item.min * 3)) * 100)}%` }} />
    </div>
  )

  const tabs = [
    ['home', 'home', t('نظرة عامة', 'Overview'), 0],
    ['orders', 'orders', t('الطلبات', 'Orders'), fresh],
    ['stock', 'box', t('المخزون', 'Stock'), unsupplied],
    ['couriers', 'truck', t('المناديب', 'Couriers'), 0],
  ]
  const titles = { home: t('صباح الخير يا منى', 'Good morning, Mona'), orders: t('طلبات اليوم', 'Today’s orders'), stock: t('المخزون', 'Stock'), couriers: t('المناديب', 'Couriers') }
  const found = orders.filter((o) => (filter === 'all' || o.step === Number(filter))
    && `${o.id} ${pair(o.shop)} ${pair(o.area)}`.toLowerCase().includes(query.trim().toLowerCase()))
  const ready = orders.filter((o) => o.step === 1).sort((a, b) => a.id - b.id)

  return (
    <BrowserFrame lang={lang} accent={accent} className="db" label={t(`لوحة إدارة ${brand}`, `${brand} management dashboard`)} url="gomla.local/admin">
      <div className="db-app" ref={app}>
        <div className="db-side">
          <p className="db-brand"><Logo /><span><b>{brand}</b><small>{t('مخزن المعادي', 'Maadi warehouse')}</small></span></p>
          <nav aria-label={t('أقسام اللوحة', 'Dashboard sections')}>
            {tabs.map(([id, icon, label, badge]) => (
              <button key={id} type="button" aria-current={view === id ? 'page' : undefined} onClick={() => go(id)}>
                <Icon name={icon} /><span>{label}</span>
                {badge > 0 && <i key={badge}>{badge}</i>}
              </button>
            ))}
          </nav>
          <p className="db-me"><span aria-hidden="true">{t('م', 'M')}</span><span><b>{t('منى عادل', 'Mona Adel')}</b><small>{t('مديرة المبيعات', 'Sales manager')}</small></span></p>
        </div>

        <div className="db-main" ref={main} data-lenis-prevent="" role="group" aria-labelledby={`${ids}t`} tabIndex={0}>
          <div className="db-page" key={view}>
            <header className="db-head">
              <div>
                <h2 id={`${ids}t`} ref={heading} tabIndex={-1}>{titles[view]}</h2>
                <p>{t('الاثنين 30 نوفمبر، 9:41 ص', 'Monday 30 November, 9:41')}</p>
              </div>
              <span className="db-live"><i />{t('مباشر', 'Live')}</span>
            </header>

            {view === 'home' && (
              <>
                <ul className="db-kpis">
                  <li className="db-kpi db-kpi--main">
                    <button type="button" onClick={() => go('orders')}>
                      <span>{t('مبيعات اليوم', 'Sales today')}</span>
                      <b key={sales}>{money(sales)}</b>
                      <small data-up={delta >= 0}><Icon name={delta >= 0 ? 'up' : 'down'} />{t(`${delta >= 0 ? 'أعلى' : 'أقل'} ${Math.abs(delta)}% من مثل هذا الوقت الأسبوع الماضي`, `${Math.abs(delta)}% ${delta >= 0 ? 'up' : 'down'} on this time last week`)}</small>
                    </button>
                  </li>
                  {[
                    [t('طلبات اليوم', 'Orders today'), orders.length, t(`${cartons(orders.reduce((s, o) => s + o.cartons, 0))}`, cartons(orders.reduce((s, o) => s + o.cartons, 0))), 'all'],
                    [t('لم تخرج بعد', 'Still in store'), waiting, t(`منها ${fresh} جديدة`, `${fresh} of them new`), fresh ? '0' : '1'],
                    [t('في الطريق', 'On the road'), road, t(`مع ${couriers.filter((c) => c.active).length} من المناديب`, `With ${couriers.filter((c) => c.active).length} couriers`), '2'],
                  ].map(([label, value, note, status]) => (
                    <li className="db-kpi" key={label}>
                      <button type="button" onClick={() => go('orders', status)}>
                        <span>{label}</span>
                        <b key={value}>{number(value)}</b>
                        <small>{note}</small>
                      </button>
                    </li>
                  ))}
                </ul>

                <section className="db-card" aria-labelledby={`${ids}s`}>
                  <div className="db-card__head">
                    <h3 id={`${ids}s`}>{t('المبيعات اليومية', 'Daily sales')} <small>{t('بالجنيه، نوفمبر. الخط المتقطع: اليوم حتى الآن', 'EGP, November. Dashed: today so far')}</small></h3>
                    <div className="db-seg" role="group" aria-label={t('المدة', 'Period')}>
                      {[7, 14].map((n) => <button key={n} type="button" aria-pressed={range === n} onClick={() => setRange(n)}>{t(`${n} ${n === 7 ? 'أيام' : 'يومًا'}`, `${n} days`)}</button>)}
                      <button type="button" aria-pressed={asTable} onClick={() => setAsTable(!asTable)}>{t('جدول', 'Table')}</button>
                    </div>
                  </div>
                  {asTable ? (
                    <div className="db-figures" tabIndex={0} role="group" aria-label={t('أرقام المبيعات', 'Sales figures')} data-lenis-prevent="">
                      <table>
                        <thead><tr><th scope="col">{t('اليوم', 'Day')}</th><th scope="col">{t('المبيعات', 'Sales')}</th></tr></thead>
                        <tbody>{[...days].reverse().map((d, i) => <tr key={d.date}><th scope="row">{d.full}{i === 0 && t(' (حتى الآن)', ' (so far)')}</th><td>{money(d.value)}</td></tr>)}</tbody>
                      </table>
                    </div>
                  ) : (
                    <SalesChart key={range} days={days} rtl={lang === 'ar'} t={t} money={money} label={t('المبيعات اليومية، تنقّل بالأسهم', 'Daily sales, move with the arrow keys')} />
                  )}
                </section>

                <section className="db-card" aria-labelledby={`${ids}w`}>
                  <div className="db-card__head">
                    <h3 id={`${ids}w`}>{t('تنبيهات المخزون', 'Stock warnings')}</h3>
                    <button type="button" className="db-link" onClick={() => go('stock')}>{t('المخزون', 'All stock')}</button>
                  </div>
                  <ul className="db-warn">
                    {low.slice(0, 3).map((item) => (
                      <li key={item.id}>
                        <span className="db-art"><Goods id={item.id} /></span>
                        <div>
                          <b>{item.name}</b>
                          <small><Icon name="alert" />{t(`المتاح ${item.stock} من حد أدنى ${item.min}`, `${item.stock} left, minimum ${item.min}`)}</small>
                        </div>
                        {supplyButton(item)}
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="db-card" aria-labelledby={`${ids}o`}>
                  <div className="db-card__head">
                    <h3 id={`${ids}o`}>{t('أحدث الطلبات', 'Latest orders')}</h3>
                    <button type="button" className="db-link" onClick={() => go('orders')}>{t(`كل الطلبات (${orders.length})`, `All orders (${orders.length})`)}</button>
                  </div>
                  {table(orders.slice(0, 4), t('أحدث الطلبات', 'Latest orders'))}
                </section>
              </>
            )}

            {view === 'orders' && (
              <section className="db-card" aria-label={titles.orders}>
                <div className="db-tools">
                  <div className="db-seg" role="group" aria-label={t('تصفية حسب الحالة', 'Filter by status')}>
                    {[['all', t('الكل', 'All')], ...statuses.map((s, i) => [String(i), s])].map(([id, label]) => (
                      <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>
                        {label} <i>{id === 'all' ? orders.length : orders.filter((o) => o.step === Number(id)).length}</i>
                      </button>
                    ))}
                  </div>
                  <label className="db-search">
                    <Icon name="search" />
                    <span className="wb-sr">{t('ابحث بالمحل أو رقم الطلب', 'Search by shop or order number')}</span>
                    <input type="search" value={query} placeholder={t('محل أو رقم طلب', 'Shop or order no.')} onChange={(e) => setQuery(e.target.value)} />
                  </label>
                </div>
                {found.length ? table(found, titles.orders) : (
                  <div className="db-empty" role="status">
                    <Icon name="orders" />
                    <p>{t('لا توجد طلبات مطابقة الآن', 'No matching orders right now')}</p>
                    <button type="button" className="wb-btn wb-btn--line" onClick={(e) => { setFilter('all'); setQuery(''); e.currentTarget.closest('.db-main').focus({ preventScroll: true }) }}>{t('عرض كل الطلبات', 'Show all orders')}</button>
                  </div>
                )}
              </section>
            )}

            {view === 'stock' && (
              <>
                <div className="db-tools">
                  <div className="db-seg" role="group" aria-label={t('تصفية المخزون', 'Filter stock')}>
                    <button type="button" aria-pressed={!lowOnly} onClick={() => setLowOnly(false)}>{t('كل الأصناف', 'All goods')} <i>{goods.length}</i></button>
                    <button type="button" aria-pressed={lowOnly} onClick={() => setLowOnly(true)}>{t('تحت الحد الأدنى', 'Below minimum')} <i>{low.length}</i></button>
                  </div>
                  <p className="db-note">{t('الكميات بالكرتونة', 'Quantities in cartons')}</p>
                </div>
                <ul className="db-stock">
                  {(lowOnly ? low : goods).map((item, i) => {
                    const on = !hidden.includes(item.id)
                    return (
                      <li key={item.id} className="db-card" style={{ '--i': i }}>
                        <span className="db-art"><Goods id={item.id} /></span>
                        <div className="db-stock__name"><h3>{item.name}</h3><small>{item.pack} · {money(item.price)}</small></div>
                        <p className="db-stock__count" data-low={item.low}><b>{item.stock}</b><small>{item.low ? t('منخفض', 'Low') : t('متوفر', 'In stock')}</small></p>
                        {meter(item)}
                        <div className="db-stock__foot">
                          <button type="button" className="db-switch" role="switch" aria-checked={on} aria-label={`${t('ظاهر في المتجر', 'Shown in store')}: ${item.name}`}
                            onClick={() => {
                              setHidden((old) => (on ? [...old, item.id] : old.filter((id) => id !== item.id)))
                              setToast({ key: `${item.id}-${on}`, text: on ? t(`أُخفي ${item.name} من المتجر`, `${item.name} hidden from the store`) : t(`ظهر ${item.name} في المتجر`, `${item.name} is back in the store`) })
                            }}>
                            <i /><span>{on ? t('ظاهر في المتجر', 'In the store') : t('مخفي', 'Hidden')}</span>
                          </button>
                          {item.low && supplyButton(item)}
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </>
            )}

            {view === 'couriers' && (
              <>
                <figure className="db-card db-mapcard">
                  <CourierMap couriers={couriers} home={t('المخزن', 'Depot')}
                    label={t(`خريطة خطوط السير: ${road} طلبات في الطريق`, `Route map: ${road} orders on the road`)} />
                  <figcaption>
                    {ready.length
                      ? t(`بانتظار الخروج: ${ready.map((o) => code(o.id)).join('، ')}`, `Waiting to leave: ${ready.map((o) => code(o.id)).join(', ')}`)
                      : t('لا توجد طلبات تنتظر الخروج', 'No orders waiting to leave')}
                  </figcaption>
                </figure>
                <ul className="db-couriers">
                  {couriers.map((c, i) => (
                    <li key={c.id} className="db-card" style={{ '--i': i, '--hue': c.hue }}>
                      <div className="db-courier">
                        <span aria-hidden="true">{c.initial}</span>
                        <div><h3>{c.name}</h3><small>{t(`منطقة ${c.area} · سلّم ${c.delivered} اليوم`, `${c.area} · ${c.delivered} delivered today`)}</small></div>
                        <em data-active={c.active}>{c.active ? t('في الطريق', 'On the road') : t('في المخزن', 'At the depot')}</em>
                      </div>
                      {c.mine.map((order) => (
                        <div className="db-drop" key={order.id}>
                          <p><b>{code(order.id)}</b> {pair(order.shop)}</p>
                          <button type="button" className="wb-btn wb-btn--line" aria-label={`${actions[2]}: ${t('طلب', 'order')} ${code(order.id)}`}
                            onClick={(e) => { e.currentTarget.closest('li').querySelector('.db-send')?.focus({ preventScroll: true }); advance(order) }}>{actions[2]}</button>
                        </div>
                      ))}
                      <button type="button" className="wb-btn db-send" aria-disabled={!ready.length || undefined} onClick={() => ready[0] && send(ready[0], c.id)}>
                        {ready.length ? t(`أرسل معه الطلب ${code(ready[0].id)}`, `Send order ${code(ready[0].id)}`) : t('لا طلبات للإرسال', 'Nothing to send')}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        <div className="db-toasts" role="status">
          {toast && (
            <div className="db-toast" key={toast.key} data-kind={toast.kind}>
              {toast.kind === 'new' ? (
                <>
                  <span className="db-toast__icon"><Icon name="cart" /></span>
                  <p><b>{t(`طلب جديد ${code(INCOMING.id)}`, `New order ${code(INCOMING.id)}`)}</b>{pair(INCOMING.shop)} · {money(INCOMING.total)}</p>
                  <button type="button" className="wb-btn" onClick={() => { setToast(null); go('orders', '0'); main.current.focus({ preventScroll: true }) }}>{t('عرض', 'View')}</button>
                </>
              ) : (
                <><span className="db-toast__icon"><Icon name="check" /></span><p><b>{toast.text}</b></p></>
              )}
            </div>
          )}
        </div>
      </div>
    </BrowserFrame>
  )
}
