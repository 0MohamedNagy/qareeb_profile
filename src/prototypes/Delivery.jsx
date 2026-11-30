import { useRef, useState } from 'react'
import { Avatar, Button, Head, Phone, Ring, Row, Tag } from './kit.jsx'
import { useNav } from './useNav.js'
import Glyph from './Glyph.jsx'
import { Delivered, District, Icon, Parcel } from './apps/deliveryArt.jsx'
import { legs, MAP, spots } from './apps/deliveryMap.js'
import './apps/delivery.css'

const ltr = (text) => `\u2066${text}\u2069`
export default function Delivery({ lang, accent, name }) {
  const t = (ar, en) => (lang === 'ar' ? ar : en)
  const nav = useNav('route')
  const [delivered, setDelivered] = useState([]) // shipment ids, in the order they were handed over
  const [code, setCode] = useState('')
  const [resent, setResent] = useState(false)
  const [filter, setFilter] = useState('open')
  const takeFocus = useRef(false)
  const stops = [
    { id: '4821', art: 'bag', who: t('سارة محمود', 'Sara Mahmoud'), where: t('14 شارع الياسمين، الدور 3', '14 Yasmin St, floor 3'), area: t('المعادي', 'Maadi'), what: t('ملابس · كيس واحد', 'Clothes · 1 bag'), hint: t('الجرس الثاني من اليمين', 'Second bell from the right'), cash: 450, at: '10:00', km: 1.2 },
    { id: '4822', art: 'mail', who: t('عمر حسين', 'Omar Hussein'), where: t('8 شارع الحديقة، مكتبة النور', '8 Garden St, Al Nour bookshop'), area: t('المعادي', 'Maadi'), what: t('مستندات · مظروف', 'Documents · 1 envelope'), hint: t('يُسلَّم عند الكاشير', 'Hand over at the counter'), cash: 0, at: '10:25', km: 0.9 },
    { id: '4823', art: 'home', who: t('نهى السيد', 'Noha ElSayed'), where: t('ميدان الزهور، عمارة 12', 'Zohour Square, building 12'), area: t('دجلة', 'Degla'), what: t('أدوات منزلية · كرتونة', 'Homeware · 1 carton'), hint: t('قابل للكسر، يُحمل بحرص', 'Fragile, carry with care'), cash: 1200, at: '10:55', km: 2.1 },
    { id: '4824', art: 'box', who: t('ياسر عبد الله', 'Yasser Abdullah'), where: t('3 طريق الكورنيش، الدور 1', '3 Corniche Rd, floor 1'), area: t('المعادي', 'Maadi'), what: t('مستلزمات مكتبية · طرد', 'Office supplies · 1 parcel'), hint: t('الاتصال قبل الصعود', 'Call before coming up'), cash: 320, at: '11:20', km: 1.6 },
  ]
  const isDone = (stop) => delivered.includes(stop.id)
  const opened = stops.find((stop) => stop.id === nav.detail)
  const next = stops.find((stop) => !isDone(stop))
  const left = stops.filter((stop) => !isDone(stop))
  const number = (value) => value.toLocaleString('en-US')
  const amount = (value) => `${number(value)} ${t('ج.م', 'EGP')}`
  const money = (value) => (value ? amount(value) : t('مدفوع مسبقًا', 'Prepaid'))
  const sum = (list) => list.reduce((total, stop) => total + stop.cash, 0)
  const cash = sum(stops.filter(isDone))
  const due = sum(left)
  const km = left.reduce((total, stop) => total + stop.km, 0).toFixed(1)
  const orderOf = (stop) => stops.indexOf(stop) + 1
  const lastDone = delivered.length ? stops.findIndex((stop) => stop.id === delivered.at(-1)) : null
  const shown = stops.filter((stop) => isDone(stop) === (filter === 'done'))
  const titles = { route: t('خط السير', 'Route'), list: t('الشحنات', 'Shipments'), day: t('ملخص اليوم', 'Day summary') }
  const courier = t('كريم فتحي', 'Karim Fathy')

  const open = (id) => {
    setCode('')
    setResent(false)
    nav.open(id)
  }
  const confirm = () => {
    takeFocus.current = true
    setDelivered([...delivered, opened.id])
  }
  const focusResult = (element) => {
    if (element && takeFocus.current) {
      takeFocus.current = false
      element.focus({ preventScroll: true })
    }
  }
  const type = (digit) => setCode((old) => (old + digit).slice(0, 4))

  const row = (stop) => (
    <li key={stop.id} data-done={isDone(stop)}>
      <span className="md-line__num">{isDone(stop) ? <Glyph name="check" /> : orderOf(stop)}</span>
      <button type="button" onClick={() => open(stop.id)}>
        <span className="md-line__art"><Parcel kind={stop.art} /></span>
        <span className="md-line__text">
          <b>{stop.who}</b>
          <small>{stop.where}</small>
          <span className="md-line__meta">
            <span className={stop.cash ? 'md-cash' : 'md-cash md-cash--paid'}>{money(stop.cash)}</span>
            <small>{isDone(stop) ? t('تم التسليم', 'Delivered') : <bdi dir="ltr">{stop.at}</bdi>}</small>
          </span>
        </span>
      </button>
    </li>
  )

  return (
    <Phone lang={lang} accent={accent} name={name} nav={nav} title={opened ? `${t('شحنة', 'Shipment')} ${ltr(`MR-${opened.id}`)}` : titles[nav.tab]}
      subtitle={opened ? t(`المحطة ${orderOf(opened)} من ${stops.length}`, `Stop ${orderOf(opened)} of ${stops.length}`) : `${name} · ${t('الاثنين 30 نوفمبر', 'Monday 30 November')}`}
      header={nav.tab === 'route' && (
        <div className="md-top">
          <Avatar text={t('ك', 'K')} />
          <div>
            <p className="md-top__hello">{t('صباح الخير', 'Good morning')}</p>
            <p className="md-top__name">{courier}</p>
          </div>
          <button type="button" className="md-top__cash" aria-label={`${t('التحصيل', 'Collected')}: ${amount(cash)}`} onClick={() => nav.go('day')}>
            <Icon name="cash" /><b key={cash}>{amount(cash)}</b>
          </button>
        </div>
      )}
      tabs={[
        { id: 'route', icon: 'route', label: t('خط السير', 'Route') },
        { id: 'list', icon: 'box', label: t('الشحنات', 'Parcels'), badge: left.length },
        { id: 'day', icon: 'chart', label: t('اليوم', 'Today') },
      ]}>
      {!opened && nav.tab === 'route' && (
        <>
          <div className="md-map" role="group" aria-label={t('خريطة خط السير', 'Route map')}>
            <District legs={legs} delivered={stops.map(isDone)} next={stops.indexOf(next)} van={lastDone} />
            {stops.map((stop, i) => (
              <button key={stop.id} type="button" className="md-pin" data-state={isDone(stop) ? 'done' : stop === next ? 'next' : 'todo'}
                style={{ left: `${(spots[i].x / MAP.width) * 100}%`, top: `${(spots[i].y / MAP.height) * 100}%` }}
                aria-label={`${t('المحطة', 'Stop')} ${i + 1}: ${stop.who}${isDone(stop) ? ` (${t('تم التسليم', 'delivered')})` : ''}`}
                onClick={() => open(stop.id)}>
                <span>{isDone(stop) ? <Glyph name="check" /> : i + 1}</span>
              </button>
            ))}
            <p className="md-map__chip">{left.length ? t(`متبقٍ ${km} كم`, `${km} km to go`) : t('اكتمل خط السير', 'Route complete')}</p>
          </div>
          {next ? (
            <>
              <div className="md-next">
                <div className="md-next__top">
                  <span className="md-next__art"><Parcel kind={next.art} /></span>
                  <div>
                    <p className="md-next__tag">{t('المحطة التالية', 'Next stop')} · <bdi dir="ltr">{next.at}</bdi></p>
                    <p className="md-next__who">{next.who}</p>
                    <p className="md-next__where">{next.where}{t('، ', ', ')}{next.area}</p>
                  </div>
                </div>
                <div className="md-next__foot">
                  <p><small>{next.cash ? t('المطلوب تحصيله', 'To collect') : t('الدفع', 'Payment')}</small><b>{money(next.cash)}</b></p>
                  <button type="button" onClick={() => open(next.id)}><Icon name="arrive" />{t('وصلت', 'I have arrived')}</button>
                </div>
              </div>
              {left.length > 1 && <Head>{t('بعدها', 'Then')}</Head>}
              {left.length > 1 && <ol className="md-line">{left.slice(1).map(row)}</ol>}
            </>
          ) : (
            <div className="md-finish" role="status">
              <b>{t('انتهت كل المحطات', 'All stops done')}</b>
              <small>{t(`سلّمت ${stops.length} شحنات وحصّلت ${amount(cash)}`, `${stops.length} shipments delivered, ${amount(cash)} collected`)}</small>
              <Button onClick={() => nav.go('day')}>{t('عرض ملخص اليوم', 'See the day summary')}</Button>
            </div>
          )}
        </>
      )}
      {!opened && nav.tab === 'list' && (
        <>
          <div className="md-switch" role="group" aria-label={t('الحالة', 'Status')} data-at={filter}>
            {[['open', t('متبقية', 'Open'), left.length], ['done', t('مُسلَّمة', 'Delivered'), delivered.length]].map(([id, label, total]) => (
              <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}<i>{total}</i></button>
            ))}
          </div>
          {shown.length > 0 ? <ol className="md-line" key={filter}>{shown.map(row)}</ol> : (
            <div className="md-empty">
              <span><Parcel kind="box" /></span>
              <b>{filter === 'done' ? t('لم تُسلَّم أي شحنة بعد', 'Nothing delivered yet') : t('لا شحنات متبقية', 'No shipments left')}</b>
              <small>{filter === 'done' ? t('تظهر هنا كل شحنة بعد تأكيدها.', 'Each shipment shows here once confirmed.') : t('أحسنت، سلّمت كل شحنات اليوم.', 'Well done, today’s parcels are all delivered.')}</small>
              <Button ghost onClick={() => setFilter(filter === 'done' ? 'open' : 'done')}>{filter === 'done' ? t('عرض المتبقية', 'Show open shipments') : t('عرض المُسلَّمة', 'Show delivered')}</Button>
            </div>
          )}
        </>
      )}
      {!opened && nav.tab === 'day' && (
        <>
          <div className="md-sum">
            <Ring value={delivered.length} max={stops.length} size={82} label={t('تقدّم اليوم', 'Day progress')}><span dir="ltr">{delivered.length}/{stops.length}</span></Ring>
            <div>
              <p>{t('التحصيل النقدي', 'Cash collected')}</p>
              <p className="md-sum__cash" key={cash}>{amount(cash)}</p>
              <p>{due ? t(`المتبقي للتحصيل: ${amount(due)}`, `${amount(due)} still to collect`) : t('اكتمل التحصيل', 'All cash collected')}</p>
            </div>
          </div>
          <div className="md-tiles">
            <p><small>{t('المُسلَّم', 'Delivered')}</small><b>{delivered.length}</b></p>
            <p><small>{t('المتبقي', 'Remaining')}</small><b>{left.length}</b></p>
            <p><small>{t('المسافة', 'Distance left')}</small><b>{left.length ? km : 0} <i>{t('كم', 'km')}</i></b></p>
          </div>
          <div className="md-chart">
            <p className="md-chart__title">{t('التحصيل حسب المحطة (ج.م)', 'Cash by stop (EGP)')}</p>
            <ol>
              {stops.map((stop, i) => (
                <li key={stop.id} data-done={isDone(stop)} style={{ '--h': stop.cash / 1200, '--i': i }}>
                  <b>{stop.cash ? number(stop.cash) : t('مدفوع', 'Paid')}</b>
                  <span><i /></span>
                  <small><span className="md-sr">{t('المحطة', 'Stop')} </span>{i + 1}<span className="md-sr">: {isDone(stop) ? t('تم التسليم', 'delivered') : t('متبقية', 'open')}</span></small>
                </li>
              ))}
            </ol>
            <p className="md-chart__key" aria-hidden="true"><i />{t('مُسلَّمة', 'Delivered')}<i />{t('متبقية', 'Open')}</p>
          </div>
          {next
            ? <Row lead={<Glyph name="pin" />} title={t('المحطة التالية', 'Next stop')} text={`${next.who} · ${next.area}`} end={<Tag>{ltr(next.at)}</Tag>} onClick={() => open(next.id)} />
            : (
              <>
                <p className="md-banner" role="status">{t('انتهى يومك. سلّم النقدية في المخزن.', 'Day complete. Hand the cash in at the depot.')}</p>
                <Button ghost onClick={() => { setFilter('done'); nav.go('list') }}>{t('مراجعة الشحنات المُسلَّمة', 'Review delivered shipments')}</Button>
              </>
            )}
        </>
      )}
      {opened && (isDone(opened) ? (
        <div className="md-result" ref={focusResult} tabIndex={-1}>
          <Delivered kind={opened.art} />
          <div role="status">
            <b>{t('تم التسليم', 'Delivered')}</b>
            <small>{t('تم التأكيد برمز المستلم', 'Confirmed with the recipient’s code')}</small>
          </div>
          <dl className="md-receipt">
            <div><dt>{t('المستلم', 'Recipient')}</dt><dd>{opened.who}</dd></div>
            <div><dt>{t('العنوان', 'Address')}</dt><dd>{opened.where}</dd></div>
            <div><dt>{opened.cash ? t('المبلغ المحصّل', 'Collected') : t('الدفع', 'Payment')}</dt><dd>{money(opened.cash)}</dd></div>
          </dl>
          <Button onClick={() => nav.go('route')}>{t('تابع خط السير', 'Continue the route')}</Button>
        </div>
      ) : (
        <>
          <div className="md-ship">
            <div className="md-ship__who">
              <span className="md-next__art"><Parcel kind={opened.art} /></span>
              <div>
                <p className="md-next__who">{opened.who}</p>
                <p className="md-next__where">{opened.what}</p>
              </div>
            </div>
            <p className="md-ship__line"><Glyph name="pin" /><span><b>{opened.where}</b><small>{opened.area} · {opened.hint}</small></span></p>
            <p className={opened.cash ? 'md-due' : 'md-due md-due--paid'}>
              <Icon name="cash" />
              <span>{opened.cash ? t('المطلوب تحصيله', 'To collect') : t('لا تحصيل', 'Nothing to collect')}</span>
              <b>{money(opened.cash)}</b>
            </p>
          </div>
          <div className="md-confirm">
            <p className="md-confirm__title">{t('رمز الاستلام', 'Delivery code')}</p>
            <p className="md-confirm__text">{t('اطلب من المستلم الرمز المكوّن من 4 أرقام', 'Ask the recipient for the 4-digit code')}</p>
            <div className="md-code" dir="ltr" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => <span key={i} data-state={code[i] ? 'full' : i === code.length ? 'next' : 'empty'}>{code[i] && <b>{code[i]}</b>}</span>)}
            </div>
            <p className="md-sr" role="status">{t(`أُدخل ${code.length} من 4 أرقام`, `${code.length} of 4 digits entered`)}</p>
            <div className="md-keys" dir="ltr" role="group" aria-label={t('لوحة الأرقام', 'Number pad')}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <button key={n} type="button" onClick={() => type(n)}>{n}</button>)}
              <span />
              <button type="button" onClick={() => type(0)}>0</button>
              <button type="button" aria-label={t('مسح', 'Delete')} onClick={() => setCode((old) => old.slice(0, -1))}><Icon name="erase" /></button>
            </div>
            <button type="button" className="md-resend" onClick={() => setResent(true)}>{t('إعادة إرسال الرمز للمستلم', 'Resend the code to the recipient')}</button>
            {resent && <p className="md-banner" role="status">{t('أُرسل الرمز برسالة نصية', 'The code was sent by text message')}</p>}
          </div>
          <Button disabled={code.length < 4} onClick={confirm}>{t('تأكيد التسليم', 'Confirm delivery')}</Button>
        </>
      ))}
    </Phone>
  )
}
