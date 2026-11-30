import { useState } from 'react'
import { Button, Card, Chips, Done, Head, Phone, Row, Tag } from './kit.jsx'
import { useNav } from './useNav.js'
import Glyph from './Glyph.jsx'

export default function Salon({ lang, accent, name }) {
  const t = (ar, en) => (lang === 'ar' ? ar : en)
  const nav = useNav('services')
  const [service, setService] = useState('cut')
  const [who, setWho] = useState('a')
  const [day, setDay] = useState('sat')
  const [time, setTime] = useState('')
  const [bookings, setBookings] = useState([])
  const services = [
    { id: 'cut', name: t('قص وتصفيف', 'Cut and style'), mins: 45, price: 180 },
    { id: 'color', name: t('صبغة', 'Colour'), mins: 90, price: 450 },
    { id: 'care', name: t('عناية بالبشرة', 'Skin care'), mins: 60, price: 300 },
    { id: 'nails', name: t('العناية بالأظافر', 'Nails'), mins: 40, price: 150 },
  ]
  const people = [['a', t('المختص أ', 'Specialist A')], ['b', t('المختص ب', 'Specialist B')]]
  const days = [['sat', t('السبت', 'Sat')], ['sun', t('الأحد', 'Sun')], ['mon', t('الاثنين', 'Mon')]]
  const picked = services.find((item) => item.id === service)
  const money = (value) => `${value} ${t('ج.م', 'EGP')}`
  const label = (list, id) => list.find(([key]) => key === id)[1]
  const summary = nav.detail === 'summary'
  const titles = { services: t('الخدمات', 'Services'), book: t('اختر الموعد', 'Pick a time'), mine: t('حجوزاتي', 'My bookings') }

  const confirm = () => {
    setBookings((old) => [...old, { id: `${Date.now()}`, service: picked.name, when: `${label(days, day)} · ${time}`, who: label(people, who) }])
    setTime('')
    nav.go('mine')
  }

  return (
    <Phone lang={lang} accent={accent} name={name} nav={nav} title={summary ? t('تأكيد الحجز', 'Confirm booking') : titles[nav.tab]}
      subtitle={t('صالون تجريبي', 'Sample salon')}
      tabs={[
        { id: 'services', icon: 'cut', label: t('الخدمات', 'Services') },
        { id: 'book', icon: 'calendar', label: t('الموعد', 'Time') },
        { id: 'mine', icon: 'user', label: t('حجوزاتي', 'Bookings'), badge: bookings.length },
      ]}>
      {nav.tab === 'services' && (
        <>
          {services.map((item) => (
            <Row key={item.id} lead={<Glyph name="cut" />} title={item.name} text={`${item.mins} ${t('دقيقة', 'min')}`}
              end={<Tag tone={service === item.id ? undefined : 'quiet'}>{money(item.price)}</Tag>}
              onClick={() => { setService(item.id); nav.go('book') }} />
          ))}
          <p className="px-note">{t('اضغط على خدمة لاختيار الموعد.', 'Tap a service to choose a time.')}</p>
        </>
      )}
      {nav.tab === 'book' && !summary && (
        <>
          <Row title={picked.name} text={`${picked.mins} ${t('دقيقة', 'min')}`} end={<b>{money(picked.price)}</b>} />
          <Head>{t('المختص', 'Specialist')}</Head>
          <Chips label={t('المختص', 'Specialist')} options={people} value={who} onChange={setWho} />
          <Head>{t('اليوم', 'Day')}</Head>
          <Chips label={t('اليوم', 'Day')} options={days} value={day} onChange={setDay} />
          <Head>{t('الساعة', 'Time')}</Head>
          <div className="px-slots" dir="ltr">
            {['11:00', '12:30', '14:00', '15:30', '17:00', '18:30'].map((slot) => (
              <button key={slot} type="button" aria-pressed={time === slot} onClick={() => setTime(slot)}>{slot}</button>
            ))}
          </div>
          <Button disabled={!time} onClick={() => nav.open('summary')}>{t('التالي', 'Continue')}</Button>
        </>
      )}
      {summary && (
        <>
          <Card tone="solid">
            <p className="px-big">{picked.name}</p>
            <p>{label(days, day)} · <bdi dir="ltr">{time}</bdi></p>
            <p>{label(people, who)}</p>
          </Card>
          <Row title={t('الإجمالي', 'Total')} end={<b>{money(picked.price)}</b>} />
          <p className="px-note">{t('الدفع في المكان (مثال).', 'Pay at the salon (example).')}</p>
          <Button onClick={confirm}>{t('تأكيد الحجز', 'Confirm')}</Button>
        </>
      )}
      {nav.tab === 'mine' && (bookings.length ? (
        bookings.map((booking) => (
          <Card key={booking.id}>
            <p className="px-split"><b>{booking.service}</b><Tag>{t('مؤكد', 'Confirmed')}</Tag></p>
            <p>{booking.when} · {booking.who}</p>
            <Button ghost onClick={() => setBookings(bookings.filter((b) => b.id !== booking.id))}>{t('إلغاء الحجز', 'Cancel booking')}</Button>
          </Card>
        ))
      ) : (
        <Done title={t('لا توجد حجوزات بعد', 'No bookings yet')}>
          <Button ghost onClick={() => nav.go('services')}>{t('احجز خدمة', 'Book a service')}</Button>
        </Done>
      ))}
    </Phone>
  )
}
