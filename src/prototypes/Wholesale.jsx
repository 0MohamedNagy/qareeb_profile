import { useState } from 'react'
import { Button, Card, Chips, Done, Head, Phone, Row, Stepper, Tag } from './kit.jsx'
import { useNav } from './useNav.js'
import Glyph from './Glyph.jsx'

export default function Wholesale({ lang, accent, name }) {
  const t = (ar, en) => (lang === 'ar' ? ar : en)
  const money = (value) => `${value.toLocaleString('en-US')} ${t('ج.م', 'EGP')}`
  const code = (id) => `\u2066#${id}\u2069`
  const nav = useNav('shop')
  const [group, setGroup] = useState('all')
  const [cart, setCart] = useState({ oil: 2 })
  const [placed, setPlaced] = useState(null)
  const goods = [
    { id: 'oil', group: 'food', name: t('زيت 1 لتر', 'Oil, 1 L'), pack: t('كرتونة 12', 'Carton of 12'), price: 840 },
    { id: 'rice', group: 'food', name: t('أرز 1 كجم', 'Rice, 1 kg'), pack: t('عبوة 10', 'Pack of 10'), price: 310 },
    { id: 'water', group: 'drink', name: t('مياه 1.5 لتر', 'Water, 1.5 L'), pack: t('كرتونة 12', 'Carton of 12'), price: 96 },
    { id: 'juice', group: 'drink', name: t('عصير 250 مل', 'Juice, 250 ml'), pack: t('كرتونة 27', 'Carton of 27'), price: 189 },
    { id: 'soap', group: 'care', name: t('صابون', 'Soap bars'), pack: t('كرتونة 48', 'Carton of 48'), price: 520 },
  ]
  const inCart = goods.filter((item) => cart[item.id] > 0)
  const total = inCart.reduce((sum, item) => sum + item.price * cart[item.id], 0)
  const set = (id, value) => setCart((old) => ({ ...old, [id]: value }))
  const orders = [
    ...(placed ? [{ id: '1043', total: placed, step: 0 }] : []),
    { id: '1042', total: 2140, step: 2 },
    { id: '1037', total: 960, step: 3 },
  ]
  const steps = [t('استلمنا الطلب', 'Order received'), t('قيد التجهيز', 'Being packed'), t('في الطريق', 'On the way'), t('تم التسليم', 'Delivered')]
  const opened = orders.find((order) => order.id === nav.detail)
  const titles = { shop: t('الكتالوج', 'Catalogue'), cart: t('السلة', 'Cart'), orders: t('طلباتي', 'My orders') }

  return (
    <Phone lang={lang} accent={accent} name={name} nav={nav} title={opened ? code(opened.id) : titles[nav.tab]}
      subtitle={t('ميني ماركت تجريبي', 'Sample mini market')}
      tabs={[
        { id: 'shop', icon: 'grid', label: t('الكتالوج', 'Shop') },
        { id: 'cart', icon: 'cart', label: t('السلة', 'Cart'), badge: inCart.length },
        { id: 'orders', icon: 'box', label: t('طلباتي', 'Orders') },
      ]}>
      {nav.tab === 'shop' && (
        <>
          <Chips label={t('الأقسام', 'Categories')} value={group} onChange={setGroup}
            options={[['all', t('الكل', 'All')], ['food', t('بقالة', 'Grocery')], ['drink', t('مشروبات', 'Drinks')], ['care', t('منظفات', 'Cleaning')]]} />
          {goods.filter((item) => group === 'all' || item.group === group).map((item) => (
            <div className="px-product" key={item.id}>
              <span className={`px-product__art px-product__art--${item.group}`} aria-hidden="true" />
              <span className="px-row__text">
                <b>{item.name}</b>
                <small>{item.pack}</small>
                <strong>{money(item.price)}</strong>
              </span>
              {cart[item.id] > 0
                ? <Stepper label={item.name} value={cart[item.id]} onChange={(v) => set(item.id, v)} />
                : <button type="button" className="px-add" aria-label={`${t('أضف', 'Add')}: ${item.name}`} onClick={() => set(item.id, 1)}>+</button>}
            </div>
          ))}
        </>
      )}
      {nav.tab === 'cart' && (inCart.length ? (
        <>
          {inCart.map((item) => (
            <Row key={item.id} title={item.name} text={money(item.price * cart[item.id])}
              end={<Stepper label={item.name} value={cart[item.id]} onChange={(v) => set(item.id, v)} />} />
          ))}
          <Card tone="solid">
            <p className="px-split"><span>{t('الإجمالي', 'Total')}</span><b className="px-big">{money(total)}</b></p>
            <p>{t('التوصيل غدًا (مثال)', 'Delivery tomorrow (example)')}</p>
          </Card>
          <Button onClick={() => { setPlaced(total); setCart({}) }}>{t('تأكيد الطلب', 'Place order')}</Button>
        </>
      ) : (
        <Done title={placed ? t(`تم تأكيد الطلب ${code(1043)}`, 'Order #1043 placed') : t('السلة فارغة', 'Your cart is empty')}>
          <Button ghost onClick={() => nav.go(placed ? 'orders' : 'shop')}>{placed ? t('تابع الطلب', 'Track it') : t('تصفّح الكتالوج', 'Browse the catalogue')}</Button>
        </Done>
      ))}
      {nav.tab === 'orders' && !opened && orders.map((order) => (
        <Row key={order.id} lead={<Glyph name="box" />} title={code(order.id)} text={money(order.total)}
          end={<Tag tone={order.step === 3 ? 'quiet' : undefined}>{steps[order.step]}</Tag>} onClick={() => nav.open(order.id)} />
      ))}
      {opened && (
        <>
          <Card><p className="px-split"><span>{t('الإجمالي', 'Total')}</span><b>{money(opened.total)}</b></p></Card>
          <Head>{t('حالة الطلب', 'Status')}</Head>
          <ol className="px-steps">
            {steps.map((step, i) => <li key={step} data-done={i <= opened.step}>{step}</li>)}
          </ol>
        </>
      )}
    </Phone>
  )
}
