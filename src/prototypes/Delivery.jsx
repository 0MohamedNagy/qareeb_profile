import { useState } from 'react'
import { Button, Card, Chips, Done, Head, Meter, Phone, Row, Tag } from './kit.jsx'
import { useNav } from './useNav.js'

function RouteMap({ stops, delivered, label }) {
  return (
    <svg className="px-map" viewBox="0 0 256 150" role="img" aria-label={label} dir="ltr">
      <path className="px-map__streets" d="M0 38h256M0 104h256M52 0v150M150 0v150M214 0v150M0 142L120 0" />
      <path className="px-map__route" d="M24 128H52V104H150V38H214V16" />
      {stops.map((stop, i) => (
        <g key={stop.id} transform={`translate(${stop.x} ${stop.y})`} className={delivered.includes(stop.id) ? 'px-map__stop is-done' : 'px-map__stop'}>
          <circle r="12" />
          <text y="4" textAnchor="middle">{i + 1}</text>
        </g>
      ))}
    </svg>
  )
}

export default function Delivery({ lang, accent, name }) {
  const t = (ar, en) => (lang === 'ar' ? ar : en)
  const nav = useNav('route')
  const [delivered, setDelivered] = useState([])
  const [code, setCode] = useState('')
  const [filter, setFilter] = useState('open')
  const stops = [
    { id: '301', x: 52, y: 104, who: t('المستلم أ', 'Recipient A'), where: t('شارع تجريبي 1، الدور 3', '1 Sample St, floor 3'), cash: 450 },
    { id: '302', x: 150, y: 74, who: t('المستلم ب', 'Recipient B'), where: t('شارع تجريبي 8، محل', '8 Sample St, shop'), cash: 0 },
    { id: '303', x: 214, y: 38, who: t('المستلم ج', 'Recipient C'), where: t('ميدان المثال، عمارة 12', 'Example Sq, building 12'), cash: 1200 },
  ]
  const opened = stops.find((stop) => stop.id === nav.detail)
  const done = opened && delivered.includes(opened.id)
  const next = stops.find((stop) => !delivered.includes(stop.id))
  const money = (value) => (value ? `${value.toLocaleString('en-US')} ${t('ج.م', 'EGP')}` : t('مدفوع', 'Prepaid'))
  const cash = stops.filter((s) => delivered.includes(s.id)).reduce((sum, s) => sum + s.cash, 0)
  const open = (id) => { setCode(''); nav.open(id) }
  const titles = { route: t('خط السير', 'Route'), list: t('الشحنات', 'Shipments'), day: t('ملخص اليوم', 'Today') }
  const row = (stop) => (
    <Row key={stop.id} lead={<span className="px-num">{stops.indexOf(stop) + 1}</span>} title={stop.who} text={stop.where}
      end={<Tag tone={delivered.includes(stop.id) ? 'quiet' : undefined}>{delivered.includes(stop.id) ? t('تم', 'Done') : money(stop.cash)}</Tag>}
      onClick={() => open(stop.id)} />
  )

  return (
    <Phone lang={lang} accent={accent} name={name} nav={nav} title={opened ? `\u2066#SH-${opened.id}\u2069` : titles[nav.tab]}
      tabs={[
        { id: 'route', icon: 'route', label: t('خط السير', 'Route') },
        { id: 'list', icon: 'box', label: t('الشحنات', 'Parcels'), badge: stops.length - delivered.length },
        { id: 'day', icon: 'chart', label: t('اليوم', 'Today') },
      ]}>
      {!opened && nav.tab === 'route' && (
        <>
          <RouteMap stops={stops} delivered={delivered} label={t('خريطة تجريبية بثلاث محطات', 'Sample map with three stops')} />
          <Head>{next ? t('المحطة التالية', 'Next stop') : t('انتهت كل المحطات', 'All stops done')}</Head>
          {next && row(next)}
          {next && <Button onClick={() => open(next.id)}>{t('وصلت', 'I have arrived')}</Button>}
        </>
      )}
      {!opened && nav.tab === 'list' && (
        <>
          <Chips label={t('الحالة', 'Status')} value={filter} onChange={setFilter} options={[['open', t('متبقية', 'Open')], ['done', t('مُسلَّمة', 'Delivered')]]} />
          {stops.filter((s) => delivered.includes(s.id) === (filter === 'done')).map(row)}
          {!stops.some((s) => delivered.includes(s.id) === (filter === 'done')) && <p className="px-note">{t('لا توجد شحنات هنا بعد.', 'Nothing here yet.')}</p>}
        </>
      )}
      {!opened && nav.tab === 'day' && (
        <>
          <Card tone="solid">
            <p>{t('المُسلَّم', 'Delivered')}</p>
            <p className="px-big" dir="ltr">{delivered.length} / {stops.length}</p>
            <Meter value={delivered.length} max={stops.length} label={t('تقدّم اليوم', 'Day progress')} />
          </Card>
          <Row title={t('تحصيل نقدي', 'Cash collected')} end={<b>{cash.toLocaleString('en-US')} {t('ج.م', 'EGP')}</b>} />
          <Row title={t('المتبقي', 'Remaining')} end={<b>{stops.length - delivered.length}</b>} />
        </>
      )}
      {opened && (done ? (
        <Done title={t('تم التسليم', 'Delivered')} text={opened.who}>
          <Button ghost onClick={() => nav.go('route')}>{t('تابع خط السير', 'Continue the route')}</Button>
        </Done>
      ) : (
        <>
          <Card>
            <p><b>{opened.who}</b></p>
            <p>{opened.where}</p>
            <p className="px-split"><span>{t('المطلوب تحصيله', 'To collect')}</span><b>{money(opened.cash)}</b></p>
          </Card>
          <Head>{t('رمز الاستلام (للتجربة: أدخل أي 4 أرقام)', 'Delivery code (demo: enter any 4 digits)')}</Head>
          <p className="px-code" dir="ltr" aria-live="polite">{[0, 1, 2, 3].map((i) => <span key={i}>{code[i] ?? ''}</span>)}</p>
          <div className="px-keys" dir="ltr">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((n) => (
              <button key={n} type="button" onClick={() => setCode((old) => (old + n).slice(0, 4))}>{n}</button>
            ))}
            <button type="button" aria-label={t('مسح', 'Delete')} onClick={() => setCode((old) => old.slice(0, -1))}>⌫</button>
          </div>
          <Button disabled={code.length < 4} onClick={() => setDelivered([...delivered, opened.id])}>{t('تأكيد التسليم', 'Confirm delivery')}</Button>
        </>
      ))}
    </Phone>
  )
}
