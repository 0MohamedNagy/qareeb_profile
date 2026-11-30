import { useEffect, useId, useRef, useState } from 'react'
import BrowserFrame, { Logo } from './BrowserFrame.jsx'
import { DeliveryScene, Goods } from './art.jsx'
import { DELIVERY_FEE, FREE_FROM, GOODS, words } from './data.js'
import Icon from './Icon.jsx'
import './store.css'

const USUAL = { oil: 1, rice: 2, water: 3 }

/** "3 أصناف", "12 صنفًا": the Arabic noun follows the number. */
function itemsAr(n) {
  if (n === 1) return 'صنف واحد'
  if (n === 2) return 'صنفان'
  const rest = n % 100
  if (rest >= 3 && rest <= 10) return `${n} أصناف`
  return `${n} ${rest >= 11 ? 'صنفًا' : 'صنف'}`
}

function Stepper({ value, max, onChange, label, t }) {
  return (
    <span className="wb-stepper" role="group" aria-label={label}>
      <button type="button" aria-label={`${t('أنقص', 'Decrease')}: ${label}`} onClick={() => onChange(value - 1)}><Icon name="minus" /></button>
      <output>{value}</output>
      <button type="button" aria-label={`${t('زِد', 'Increase')}: ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}><Icon name="plus" /></button>
    </span>
  )
}

export default function StoreSite({ lang = 'ar', accent, name }) {
  const { t, number, money, code, cartons: cartonWords } = words(lang)
  const brand = name || t('جملة', 'Gomla')
  const shop = t('ميني ماركت البركة', 'Al Baraka Market')
  const ids = useId()
  const [page, setPage] = useState('shop')
  const [group, setGroup] = useState('all')
  const [query, setQuery] = useState('')
  const [cart, setCart] = useState({ oil: 2 })
  const [open, setOpen] = useState(false)
  const [receipt, setReceipt] = useState(null)
  const [slot, setSlot] = useState(0)
  const [pay, setPay] = useState(0)
  const [placed, setPlaced] = useState([])
  const [said, setSaid] = useState('')
  const scroller = useRef(null)
  const catalogue = useRef(null)
  const drawer = useRef(null)
  const opener = useRef(null)
  const addFocus = useRef(null)

  const goods = GOODS.map((item) => ({ ...item, name: t(item.ar, item.en), pack: t(item.packAr, item.packEn) }))
  const lines = goods.filter((item) => cart[item.id] > 0)
  const subtotal = lines.reduce((sum, item) => sum + item.price * cart[item.id], 0)
  const count = lines.reduce((sum, item) => sum + cart[item.id], 0)
  const fee = subtotal >= FREE_FROM ? 0 : DELIVERY_FEE
  const total = subtotal + fee
  const needle = query.trim().toLowerCase()
  const shown = goods.filter((item) => (group === 'all' || item.group === group) && item.name.toLowerCase().includes(needle))
  const slots = [t('غدًا، 10 ص – 1 م', 'Tomorrow, 10:00 – 13:00'), t('غدًا، 4 – 7 م', 'Tomorrow, 16:00 – 19:00')]
  const pays = [t('نقدًا عند الاستلام', 'Cash on delivery'), t('على حساب المحل', 'On shop account')]
  const groups = [
    ['all', t('كل المنتجات', 'All goods'), ['oil', 'soda', 'soap']],
    ['food', t('بقالة', 'Grocery'), ['rice', 'sauce', 'pasta']],
    ['drink', t('مشروبات', 'Drinks'), ['water', 'juice', 'soda']],
    ['care', t('عناية ونظافة', 'Care & cleaning'), ['powder', 'tissue', 'soap']],
  ]
  const orders = [
    ...placed,
    { id: 2407, total: 2140, cartons: 5, step: 2, when: t('يصل اليوم قبل 1 م', 'Arriving today by 13:00') },
    { id: 2391, total: 960, cartons: 10, step: 3, when: t('سُلّم يوم الأربعاء 25 نوفمبر', 'Delivered Wed, 25 November'), again: { water: 10 } },
  ]
  const steps = [t('استلمنا الطلب', 'Received'), t('قيد التجهيز', 'Packing'), t('في الطريق', 'On the way'), t('تم التسليم', 'Delivered')]

  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const set = (item, value) => {
    const next = Math.max(0, Math.min(item.stock, value))
    setCart((old) => ({ ...old, [item.id]: next }))
    setSaid(next ? `${item.name}: ${cartonWords(next)}` : t(`حُذف ${item.name} من الطلب`, `${item.name} removed from the order`))
  }
  const addMany = (basket, message) => {
    setCart((old) => {
      const next = { ...old }
      for (const item of GOODS) if (basket[item.id]) next[item.id] = Math.min(item.stock, (next[item.id] ?? 0) + basket[item.id])
      return next
    })
    setSaid(message)
    show()
  }
  const show = () => {
    // Remember what opened the drawer so focus can go back to it.
    opener.current = document.activeElement
    setReceipt(null)
    setOpen(true)
  }
  const close = () => {
    setOpen(false)
    setReceipt(null)
  }
  const toCatalogue = () => {
    const box = scroller.current
    const target = catalogue.current
    if (!box || !target) return
    const top = box.scrollTop + target.getBoundingClientRect().top - box.getBoundingClientRect().top - 8
    box.scrollTo({ top, behavior: calm() ? 'auto' : 'smooth' })
    target.focus({ preventScroll: true })
  }
  const go = (next) => {
    close()
    setPage(next)
    scroller.current?.scrollTo({ top: 0 })
  }
  const confirm = () => {
    const order = { id: 2418 + placed.length, total, cartons: count, step: 0, when: slots[slot], pay: pays[pay] }
    setPlaced((old) => [order, ...old])
    setReceipt(order)
    setCart({})
    setSaid('')
  }

  // The drawer takes the keyboard while it is open and gives it back when it closes.
  const wasOpen = useRef(false)
  useEffect(() => {
    if (open) {
      drawer.current?.focus({ preventScroll: true })
    } else if (wasOpen.current) {
      const back = opener.current?.isConnected ? opener.current : addFocus.current
      back?.focus({ preventScroll: true })
    }
    wasOpen.current = open
  }, [open, receipt])

  const threshold = (
    <div className="st-free">
      <span className="st-free__icon"><Icon name="truck" /></span>
      <div>
        <p>{subtotal >= FREE_FROM ? <b>{t('طلبك مؤهّل للتوصيل المجاني', 'Your order ships free')}</b>
          : <><b>{t(`باقي ${money(FREE_FROM - subtotal)}`, `${money(FREE_FROM - subtotal)} to go`)}</b> {t('على التوصيل المجاني', 'for free delivery')}</>}</p>
        <div className="st-free__bar" role="progressbar" aria-label={t('التقدّم نحو التوصيل المجاني', 'Progress to free delivery')}
          aria-valuemin={0} aria-valuemax={FREE_FROM} aria-valuenow={Math.min(subtotal, FREE_FROM)}>
          <i style={{ width: `${Math.min(100, (subtotal / FREE_FROM) * 100)}%` }} />
        </div>
      </div>
    </div>
  )

  return (
    <BrowserFrame lang={lang} accent={accent} className="st" label={t(`متجر ${brand} للمحلات`, `${brand} store for shops`)} url="gomla/shop">
      <div className="st-site" inert={open}>
        <header className="st-nav">
          <button type="button" className="st-brand" aria-label={t(`${brand}، الصفحة الرئيسية`, `${brand}, home`)} onClick={() => go('shop')}>
            <Logo /><b>{brand}</b>
          </button>
          <nav aria-label={t('أقسام الموقع', 'Site')}>
            {[['shop', t('المتجر', 'Shop')], ['orders', t('طلباتي', 'Orders')]].map(([id, label]) => (
              <button key={id} type="button" aria-current={page === id ? 'page' : undefined} onClick={() => go(id)}>{label}</button>
            ))}
          </nav>
          <p className="st-nav__who"><span aria-hidden="true">{t('ب', 'B')}</span>{shop}</p>
          <button type="button" ref={addFocus} className="st-cartbtn" aria-haspopup="dialog" onClick={show}>
            <Icon name="cart" />
            <span className="wb-sr">{t('طلبك:', 'Your order:')} </span>
            <span className="st-cartbtn__sum">{money(subtotal)}</span>{' '}
            {count > 0 && <i key={count} aria-hidden="true">{count}</i>}
            <span className="wb-sr"> {count > 0 ? t(`عدد الكراتين: ${count}`, `Cartons: ${count}`) : t('فارغ', 'empty')}</span>
          </button>
        </header>

        <div className="st-scroll" ref={scroller} data-lenis-prevent="">
          {page === 'shop' ? (
            <div className="st-page" key="shop">
              <section className="st-hero" aria-labelledby={`${ids}h`}>
                <div className="st-hero__text">
                  <p className="st-hero__tag">{t('أسعار الجملة للمحلات', 'Wholesale prices for shops')}</p>
                  <h2 id={`${ids}h`}>{t('رفوف محلك عامرة، من غير مشوار', 'Full shelves, no market run')}</h2>
                  <p>{t('اطلب قبل 8 مساءً ويصلك غدًا حتى باب المحل.', 'Order by 8 pm and it reaches your door tomorrow.')}</p>
                  <div className="st-hero__actions">
                    <button type="button" className="wb-btn st-hero__go" onClick={toCatalogue}>{t('ابدأ طلبك', 'Start your order')}<Icon name="next" /></button>
                    <button type="button" className="wb-btn st-hero__again" onClick={() => addMany(USUAL, t('أضفنا طلبك المعتاد', 'Your usual basket was added'))}>{t('أضف طلبك المعتاد', 'Add your usual')}</button>
                  </div>
                </div>
                <DeliveryScene />
              </section>

              {threshold}

              <section aria-labelledby={`${ids}c`}>
                <h3 className="st-title" id={`${ids}c`}>{t('الأقسام', 'Categories')}</h3>
                <div className="st-cats">
                  {groups.map(([id, label, art]) => {
                    const size = goods.filter((g) => id === 'all' || g.group === id).length
                    return (
                      <button key={id} type="button" className={`st-cat st-cat--${id}`} aria-pressed={group === id} onClick={() => { setGroup(id); setQuery('') }}>
                        <span className="st-cat__art" aria-hidden="true">{art.map((item) => <Goods key={item} id={item} />)}</span>
                        <b>{label}</b>
                        <small>{t(itemsAr(size), `${size} ${size === 1 ? 'item' : 'items'}`)}</small>
                      </button>
                    )
                  })}
                </div>
              </section>

              <section aria-labelledby={`${ids}p`}>
                <div className="st-bar">
                  <h3 className="st-title" id={`${ids}p`} ref={catalogue} tabIndex={-1}>{groups.find(([id]) => id === group)[1]}</h3>
                  <label className="st-search">
                    <Icon name="search" />
                    <span className="wb-sr">{t('ابحث عن صنف', 'Search goods')}</span>
                    <input type="search" value={query} placeholder={t('ابحث عن صنف', 'Search goods')} onChange={(e) => setQuery(e.target.value)} />
                  </label>
                </div>
                {shown.length ? (
                  <ul className="st-grid">
                    {shown.map((item, i) => (
                      <li className="st-item" key={item.id} style={{ '--i': Math.min(i, 8) }} data-in={cart[item.id] > 0}>
                        <span className={`st-item__art st-tone--${item.id}`}>
                          <Goods id={item.id} />
                          {item.stock < 10 && <em>{t(`المتاح ${cartonWords(item.stock)}`, `Only ${item.stock} left`)}</em>}
                        </span>
                        <h4>{item.name}</h4>
                        <p className="st-item__pack">{item.pack}</p>
                        <p className="st-item__price"><strong>{number(item.price)}</strong> {t('ج.م للكرتونة', 'EGP / carton')}</p>
                        <div className="st-item__buy">
                          {cart[item.id] > 0
                            ? <Stepper t={t} label={item.name} value={cart[item.id]} max={item.stock} onChange={(v) => {
                              set(item, v)
                              if (!v) requestAnimationFrame(() => scroller.current?.querySelector(`[data-add="${item.id}"]`)?.focus({ preventScroll: true }))
                            }} />
                            : (
                              <button type="button" className="wb-btn st-add" data-add={item.id} aria-label={`${t('أضف إلى الطلب', 'Add to order')}: ${item.name}`}
                                onClick={(e) => {
                                  const card = e.currentTarget.closest('li')
                                  set(item, 1)
                                  requestAnimationFrame(() => card.querySelector('.wb-stepper button:last-child')?.focus({ preventScroll: true }))
                                }}>
                                <Icon name="plus" />{t('أضف', 'Add')}
                              </button>
                            )}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="st-empty" role="status">
                    <Icon name="search" />
                    <p>{t(`لا يوجد صنف باسم «${query.trim()}» في هذا القسم`, `Nothing called “${query.trim()}” in this category`)}</p>
                    <button type="button" className="wb-btn wb-btn--line" onClick={() => { setQuery(''); setGroup('all') }}>{t('عرض كل المنتجات', 'Show all goods')}</button>
                  </div>
                )}
              </section>

              <ul className="st-promises">
                <li><Icon name="truck" /><span><b>{t('توصيل في اليوم التالي', 'Next-day delivery')}</b>{t('داخل القاهرة والجيزة', 'Across Cairo and Giza')}</span></li>
                <li><Icon name="wallet" /><span><b>{t('الدفع عند الاستلام', 'Pay on delivery')}</b>{t('أو على حساب المحل', 'Or on your shop account')}</span></li>
                <li><Icon name="clock" /><span><b>{t('مواعيد المخزن', 'Warehouse hours')}</b>{t('يوميًا من 9 ص إلى 9 م', 'Daily, 9:00 – 21:00')}</span></li>
              </ul>
            </div>
          ) : (
            <div className="st-page" key="orders">
              <div>
                <h2 className="st-orders__title">{t('طلباتي', 'My orders')}</h2>
                <p className="st-orders__sub">{shop} · {t('شارع النصر، المعادي', 'El Nasr St, Maadi')}</p>
              </div>
              <ul className="st-orders">
                {orders.map((order, i) => (
                  <li key={order.id} style={{ '--i': i }}>
                    <div className="st-order__head">
                      <h3>{t('طلب', 'Order')} {code(order.id)}</h3>
                      <span className="st-chip" data-step={order.step}>{steps[order.step]}</span>
                      <strong>{money(order.total)}</strong>
                    </div>
                    <p className="st-order__meta">{cartonWords(order.cartons)} · {order.when}</p>
                    <ol className="st-track" aria-label={t('مراحل الطلب', 'Order progress')}>
                      {steps.map((step, at) => <li key={step} data-done={at <= order.step} aria-current={at === order.step ? 'step' : undefined}>{step}</li>)}
                    </ol>
                    {order.step === 2 && (
                      <p className="st-courier"><span aria-hidden="true">{t('أ', 'A')}</span><b>{t('أحمد سمير', 'Ahmed Samir')}</b>{t('مندوب التوصيل، في الطريق إليك', 'Your courier is on the way')}</p>
                    )}
                    {order.again && (
                      <button type="button" className="wb-btn wb-btn--line" onClick={() => addMany(order.again, t('أضفنا أصناف الطلب السابق', 'Items from that order were added'))}>{t('اطلبه مرة أخرى', 'Order it again')}</button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {page === 'shop' && count > 0 && (
          <div className="st-dock">
            <p><b key={subtotal}>{money(subtotal)}</b><span>{cartonWords(count)}</span></p>
            <button type="button" className="wb-btn" aria-haspopup="dialog" onClick={show}>{t('مراجعة الطلب', 'Review order')}<Icon name="next" /></button>
          </div>
        )}
      </div>
      <p className="wb-sr" role="status">{said}</p>

      {open && (
        <div className="st-over">
          <div className="st-scrim" aria-hidden="true" onClick={close} />
          <div className="st-drawer" role="dialog" aria-modal="true" aria-labelledby={`${ids}d`} ref={drawer} tabIndex={-1}
            onKeyDown={(e) => {
              if (e.key === 'Escape') { e.stopPropagation(); close() }
              if (e.key !== 'Tab') return
              const all = [...drawer.current.querySelectorAll('button:not(:disabled), input:checked')]
              const edge = e.shiftKey ? all[0] : all.at(-1)
              if (document.activeElement === edge || document.activeElement === drawer.current) {
                e.preventDefault()
                ;(e.shiftKey ? all.at(-1) : all[0])?.focus()
              }
            }}>
            <div className="st-drawer__head">
              <h2 id={`${ids}d`}>{receipt ? t('تأكيد الطلب', 'Confirmation') : t('طلبك', 'Your order')}</h2>
              {!receipt && count > 0 && <span>{cartonWords(count)}</span>}
              <button type="button" className="st-close" aria-label={t('إغلاق', 'Close')} onClick={close}><Icon name="close" /></button>
            </div>
            {receipt ? (
              <div className="st-drawer__body st-done" data-lenis-prevent="">
                <svg className="st-done__mark" viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="32" /><path d="M22 37l10 10 19-21" pathLength="1" /></svg>
                <div role="status">
                  <h3>{t(`تم تأكيد الطلب ${code(receipt.id)}`, `Order ${code(receipt.id)} confirmed`)}</h3>
                  <p>{t('يصلك', 'Arrives')} {receipt.when}</p>
                </div>
                <dl className="st-receipt">
                  <div><dt>{t('عدد الكراتين', 'Cartons')}</dt><dd>{receipt.cartons}</dd></div>
                  <div><dt>{t('طريقة الدفع', 'Payment')}</dt><dd>{receipt.pay}</dd></div>
                  <div><dt>{t('الإجمالي', 'Total')}</dt><dd>{money(receipt.total)}</dd></div>
                </dl>
                <p className="st-courier"><span aria-hidden="true">{t('أ', 'A')}</span><b>{t('أحمد سمير', 'Ahmed Samir')}</b>{t('مندوب التوصيل لمنطقتك', 'Courier for your area')}</p>
                <button type="button" className="wb-btn" onClick={() => { opener.current = null; go('orders') }}>{t('تتبّع الطلب', 'Track order')}</button>
                <button type="button" className="wb-btn wb-btn--line" onClick={close}>{t('متابعة التسوق', 'Keep shopping')}</button>
              </div>
            ) : lines.length ? (
              <>
                <div className="st-drawer__body" data-lenis-prevent="">
                  <ul className="st-lines">
                    {lines.map((item) => (
                      <li key={item.id}>
                        <span className={`st-thumb st-tone--${item.id}`}><Goods id={item.id} /></span>
                        <div className="st-lines__text"><b>{item.name}</b><small>{item.pack}</small></div>
                        <button type="button" className="st-remove" aria-label={`${t('احذف', 'Remove')}: ${item.name}`} onClick={() => { set(item, 0); drawer.current.focus() }}><Icon name="trash" /></button>
                        <Stepper t={t} label={item.name} value={cart[item.id]} max={item.stock} onChange={(v) => { set(item, v); if (!v) drawer.current.focus() }} />
                        <strong>{money(item.price * cart[item.id])}</strong>
                      </li>
                    ))}
                  </ul>
                  {threshold}
                  {[[t('موعد التوصيل', 'Delivery time'), slots, slot, setSlot], [t('طريقة الدفع', 'Payment'), pays, pay, setPay]].map(([label, options, value, change], at) => (
                    <fieldset className="st-choice" key={label}>
                      <legend>{label}</legend>
                      {options.map((option, i) => (
                        <label key={option}>
                          <input type="radio" name={`${ids}${at}`} checked={value === i} onChange={() => change(i)} />
                          <span>{option}</span>
                        </label>
                      ))}
                    </fieldset>
                  ))}
                  <dl className="st-receipt">
                    <div><dt>{t('قيمة البضاعة', 'Goods')}</dt><dd>{money(subtotal)}</dd></div>
                    <div><dt>{t('التوصيل', 'Delivery')}</dt><dd>{fee ? money(fee) : t('مجاني', 'Free')}</dd></div>
                  </dl>
                </div>
                <div className="st-drawer__foot">
                  <p><span>{t('الإجمالي', 'Total')}</span><b key={total}>{money(total)}</b></p>
                  <button type="button" className="wb-btn" onClick={confirm}>{t('تأكيد الطلب', 'Place order')}</button>
                </div>
              </>
            ) : (
              <div className="st-drawer__body st-done">
                <span className="st-done__empty"><Icon name="cart" /></span>
                <div><h3>{t('طلبك فارغ', 'Your order is empty')}</h3><p>{t('أضف الأصناف التي يحتاجها محلك', 'Add what your shop needs')}</p></div>
                <button type="button" className="wb-btn" onClick={() => { opener.current = null; go('shop') }}>{t('تصفّح المنتجات', 'Browse goods')}</button>
              </div>
            )}
          </div>
        </div>
      )}
    </BrowserFrame>
  )
}
