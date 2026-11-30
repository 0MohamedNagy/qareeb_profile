import { useState } from 'react'
import { Avatar, Button, Card, Chips, Done, Head, Phone, Row, Stepper, Tag } from './kit.jsx'
import { useNav } from './useNav.js'
import Glyph from './Glyph.jsx'
import Pack from './apps/wholesaleArt.jsx'
import './apps/wholesale.css'

export default function Wholesale({ lang, accent, name }) {
  const t = (ar, en) => (lang === 'ar' ? ar : en)
  const number = (value) => value.toLocaleString('en-US')
  const money = (value) => `${number(value)} ${t('ج.م', 'EGP')}`
  const code = (id) => `⁦#${id}⁩`
  const nav = useNav('shop')
  const [group, setGroup] = useState('all')
  const [cart, setCart] = useState({ oil: 2 })
  const [placed, setPlaced] = useState(null)
  const goods = [
    { id: 'oil', group: 'food', name: t('زيت عبّاد الشمس', 'Sunflower oil'), pack: t('12 × 1 لتر', '12 × 1 L'), price: 840 },
    { id: 'rice', group: 'food', name: t('أرز مصري فاخر', 'Egyptian rice'), pack: t('10 × 1 كجم', '10 × 1 kg'), price: 310 },
    { id: 'water', group: 'drink', name: t('مياه معدنية', 'Mineral water'), pack: t('12 × 1.5 لتر', '12 × 1.5 L'), price: 96 },
    { id: 'juice', group: 'drink', name: t('عصير برتقال', 'Orange juice'), pack: t('27 × 250 مل', '27 × 250 ml'), price: 189 },
    { id: 'tea', group: 'food', name: t('شاي أسود', 'Black tea'), pack: t('24 × 250 جم', '24 × 250 g'), price: 1150 },
    { id: 'soap', group: 'care', name: t('صابون لافندر', 'Lavender soap'), pack: t('48 قطعة', '48 bars'), price: 520 },
  ]
  const inCart = goods.filter((item) => cart[item.id] > 0)
  const total = inCart.reduce((sum, item) => sum + item.price * cart[item.id], 0)
  const cartons = inCart.reduce((sum, item) => sum + cart[item.id], 0)
  const set = (id, value) => setCart((old) => ({ ...old, [id]: value }))
  const orders = [
    ...(placed ? [{ id: '2418', total: placed, step: 0 }] : []),
    { id: '2407', total: 2140, step: 2 },
    { id: '2391', total: 960, step: 3 },
  ]
  const steps = [t('استلمنا الطلب', 'Order received'), t('قيد التجهيز', 'Being packed'), t('في الطريق', 'On the way'), t('تم التسليم', 'Delivered')]
  const opened = orders.find((order) => order.id === nav.detail)
  const titles = { shop: t('الكتالوج', 'Catalogue'), cart: t('سلة الطلب', 'Your cart'), orders: t('طلباتي', 'My orders') }
  const shop = t('ميني ماركت البركة', 'Al Baraka Market')

  return (
    <Phone lang={lang} accent={accent} name={name} nav={nav} title={opened ? `${t('طلب', 'Order')} ${code(opened.id)}` : titles[nav.tab]}
      subtitle={shop}
      header={nav.tab === 'shop' && (
        <div className="wh-top">
          <Avatar text={t('ب', 'B')} square />
          <div>
            <p className="wh-top__hello">{t('صباح الخير', 'Good morning')}</p>
            <p className="wh-top__shop">{shop}</p>
          </div>
          <button type="button" className="wh-top__cart" aria-label={`${titles.cart}: ${cartons}`} onClick={() => nav.go('cart')}>
            <Glyph name="cart" />{cartons > 0 && <i key={cartons}>{cartons}</i>}
          </button>
        </div>
      )}
      tabs={[
        { id: 'shop', icon: 'grid', label: t('الكتالوج', 'Shop') },
        { id: 'cart', icon: 'cart', label: t('السلة', 'Cart'), badge: inCart.length },
        { id: 'orders', icon: 'box', label: t('طلباتي', 'Orders') },
      ]}>
      {nav.tab === 'shop' && (
        <>
          <Card tone="solid">
            <p className="wh-offer__tag">{t('عرض الأسبوع', 'This week')}</p>
            <p className="wh-offer__title">{t('توصيل مجاني للطلبات فوق 2,000 ج.م', 'Free delivery over 2,000 EGP')}</p>
            <div className="wh-offer__bar"><i style={{ width: `${Math.min(100, total / 20)}%` }} /></div>
            <p className="wh-offer__left">{total >= 2000 ? t('طلبك مؤهّل للتوصيل المجاني', 'Your order ships free') : t(`باقي ${money(2000 - total)}`, `${money(2000 - total)} to go`)}</p>
          </Card>
          <Chips label={t('الأقسام', 'Categories')} value={group} onChange={setGroup}
            options={[['all', t('الكل', 'All')], ['food', t('بقالة', 'Grocery')], ['drink', t('مشروبات', 'Drinks')], ['care', t('عناية', 'Care')]]} />
          <div className="wh-grid">
            {goods.filter((item) => group === 'all' || item.group === group).map((item, i) => (
              <div className="wh-item" key={item.id} style={{ '--i': i }}>
                <span className={`wh-item__art wh-item__art--${item.id}`}><Pack id={item.id} /></span>
                <b>{item.name}</b>
                <small>{item.pack}</small>
                <div className="wh-item__buy">
                  {cart[item.id] > 0
                    ? <Stepper label={item.name} value={cart[item.id]} onChange={(v) => set(item.id, v)} />
                    : (
                      <>
                        <strong>{number(item.price)} <small>{t('ج.م', 'EGP')}</small></strong>
                        <button type="button" className="px-add" aria-label={`${t('أضف', 'Add')}: ${item.name}`} onClick={() => set(item.id, 1)}>+</button>
                      </>
                    )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      {nav.tab === 'cart' && (inCart.length ? (
        <>
          {inCart.map((item) => (
            <Row key={item.id} lead={<span className={`wh-thumb wh-item__art--${item.id}`}><Pack id={item.id} /></span>} title={item.name} text={money(item.price * cart[item.id])}
              end={<Stepper label={item.name} value={cart[item.id]} onChange={(v) => set(item.id, v)} />} />
          ))}
          <Card>
            <p className="px-split"><span>{t('عدد الكراتين', 'Cartons')}</span><b>{cartons}</b></p>
            <p className="px-split"><span>{t('التوصيل', 'Delivery')}</span><b>{total >= 2000 ? t('مجاني', 'Free') : money(60)}</b></p>
            <p className="px-split wh-total"><span>{t('الإجمالي', 'Total')}</span><b key={total}>{money(total >= 2000 ? total : total + 60)}</b></p>
          </Card>
          <Row lead={<Glyph name="pin" />} title={t('التوصيل غدًا، 10 ص – 1 م', 'Tomorrow, 10:00 – 13:00')} text={t('شارع النصر، المعادي', 'El Nasr St, Maadi')} />
          <Button onClick={() => { setPlaced(total >= 2000 ? total : total + 60); setCart({}) }}>{t('تأكيد الطلب', 'Place order')}</Button>
        </>
      ) : (
        <Done title={placed ? t(`تم تأكيد الطلب ${code(2418)}`, 'Order #2418 placed') : t('السلة فارغة', 'Your cart is empty')}
          text={placed ? t('يصلك غدًا بين 10 ص و1 م', 'Arrives tomorrow, 10:00 – 13:00') : undefined}>
          <Button ghost onClick={() => nav.go(placed ? 'orders' : 'shop')}>{placed ? t('تتبّع الطلب', 'Track order') : t('تصفّح الكتالوج', 'Browse the catalogue')}</Button>
        </Done>
      ))}
      {nav.tab === 'orders' && !opened && orders.map((order) => (
        <Row key={order.id} lead={<Glyph name="box" />} title={`${t('طلب', 'Order')} ${code(order.id)}`} text={money(order.total)}
          end={<Tag tone={order.step === 3 ? 'quiet' : undefined}>{steps[order.step]}</Tag>} onClick={() => nav.open(order.id)} />
      ))}
      {opened && (
        <>
          <Card tone="solid">
            <p>{steps[opened.step]}</p>
            <p className="px-big">{money(opened.total)}</p>
            <div className="wh-road" style={{ '--at': opened.step / 3 }}><i /><span><Glyph name="box" /></span></div>
          </Card>
          <Head>{t('حالة الطلب', 'Status')}</Head>
          <ol className="px-steps">
            {steps.map((step, i) => <li key={step} data-done={i <= opened.step}>{step}</li>)}
          </ol>
          {opened.step === 2 && <Row lead={<Avatar text={t('أ', 'A')} size={32} />} title={t('أحمد سمير', 'Ahmed Samir')} text={t('مندوب التوصيل', 'Your courier')} />}
        </>
      )}
    </Phone>
  )
}
