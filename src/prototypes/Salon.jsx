import { useState } from 'react'
import { Button, Phone } from './kit.jsx'
import { useNav } from './useNav.js'
import Glyph from './Glyph.jsx'
import { EmptyCalendar, Portrait, ServiceArt, Vanity } from './apps/salonArt.jsx'
import './apps/salon.css'

const SLOTS = ['11:00', '12:30', '14:00', '15:30', '17:00', '18:30']
// Stable, so it runs once as the message appears: the button that caused it has left the screen.
const focus = (element) => element?.focus({ preventScroll: true })

export default function Salon({ lang, accent, name }) {
  const t = (ar, en) => (lang === 'ar' ? ar : en)
  const nav = useNav('services')
  const [service, setService] = useState('cut')
  const [who, setWho] = useState('salma')
  const [day, setDay] = useState('d5')
  const [time, setTime] = useState('')
  const [remind, setRemind] = useState(true)
  const [bookings, setBookings] = useState([])
  const [asking, setAsking] = useState(null)
  const [notice, setNotice] = useState(null)
  const services = [
    { id: 'cut', name: t('قص وتصفيف', 'Cut and style'), mins: 45, price: 180 },
    { id: 'color', name: t('صبغة شعر', 'Hair colour'), mins: 90, price: 450 },
    { id: 'care', name: t('عناية بالبشرة', 'Skin care'), mins: 60, price: 300 },
    { id: 'nails', name: t('العناية بالأظافر', 'Nail care'), mins: 40, price: 150 },
  ]
  const people = [
    { id: 'salma', first: t('سلمى', 'Salma'), name: t('سلمى فؤاد', 'Salma Fouad') },
    { id: 'nada', first: t('ندى', 'Nada'), name: t('ندى الشريف', 'Nada El Sherif') },
    { id: 'rana', first: t('رنا', 'Rana'), name: t('رنا عادل', 'Rana Adel') },
  ]
  const days = [
    { id: 'd1', short: t('ثلاثاء', 'Tue'), long: t('الثلاثاء', 'Tuesday'), date: 1 },
    { id: 'd2', short: t('أربعاء', 'Wed'), long: t('الأربعاء', 'Wednesday'), date: 2 },
    { id: 'd3', short: t('خميس', 'Thu'), long: t('الخميس', 'Thursday'), date: 3 },
    { id: 'd5', short: t('سبت', 'Sat'), long: t('السبت', 'Saturday'), date: 5 },
    { id: 'd6', short: t('أحد', 'Sun'), long: t('الأحد', 'Sunday'), date: 6 },
    { id: 'd7', short: t('اثنين', 'Mon'), long: t('الاثنين', 'Monday'), date: 7 },
  ]
  const month = t('ديسمبر', 'Dec')
  const find = (list, id) => list.find((item) => item.id === id)
  const money = (value) => `${value} ${t('ج.م', 'EGP')}`
  const mins = (value) => `${value} ${t('دقيقة', 'min')}`
  const clock = (slot) => {
    const [h, m] = slot.split(':')
    return `${h % 12 || 12}:${m} ${h < 12 ? t('ص', 'AM') : t('م', 'PM')}`
  }
  const dateOf = (id) => `${find(days, id).long} ${find(days, id).date} ${month}`
  // A slot is gone when the diary already has it, or when it was just booked here.
  const taken = (person, date, slot) => (find(days, date).date + people.findIndex((p) => p.id === person) * 2 + SLOTS.indexOf(slot)) % 4 === 0
    || bookings.some((b) => b.day === date && b.time === slot)
  const free = (person) => SLOTS.filter((slot) => !taken(person, day, slot)).length
  const freeText = (n) => (lang === 'ar'
    ? (n === 0 ? 'لا مواعيد' : n === 1 ? 'موعد واحد' : n === 2 ? 'موعدان' : `${n} مواعيد`)
    : (n === 0 ? 'Full' : `${n} free`))
  const picked = find(services, service)
  const summary = nav.detail === 'summary'
  const titles = { services: t('الخدمات', 'Services'), book: t('اختيار الموعد', 'Pick a time'), mine: t('حجوزاتي', 'My bookings') }
  const salon = t('صالون دار الريحان', 'Dar El Rayhan Salon')

  const move = (tab) => { setNotice(null); setAsking(null); nav.go(tab) }
  const choose = (id) => { setService(id); move('book') }
  const pickWho = (id) => { setWho(id); if (time && taken(id, day, time)) setTime('') }
  const pickDay = (id) => { setDay(id); if (time && taken(who, id, time)) setTime('') }
  const confirm = () => {
    const id = `${day}-${who}-${time}`
    setBookings((old) => [...old, { id, service, who, day, time, remind }])
    setTime('')
    nav.go('mine')
    setNotice({ id, text: t('تم تأكيد حجزك', 'Your booking is confirmed') })
  }
  const cancel = (id) => {
    setBookings((old) => old.filter((b) => b.id !== id))
    setAsking(null)
    setNotice({ text: t('تم إلغاء الحجز', 'Booking cancelled') })
  }
  const ordered = [...bookings].sort((a, b) => find(days, a.day).date - find(days, b.day).date || SLOTS.indexOf(a.time) - SLOTS.indexOf(b.time))
  const next = ordered[0]

  return (
    <Phone lang={lang} accent={accent} name={name} nav={{ ...nav, go: move }} title={summary ? t('مراجعة الحجز', 'Review booking') : titles[nav.tab]}
      subtitle={salon}
      header={nav.tab === 'services' && (
        <div className="sa-top">
          <span className="sa-face"><Portrait id="rana" /></span>
          <div>
            <p className="sa-top__hello">{t('أهلًا، مريم', 'Hello, Mariam')}</p>
            <p className="sa-top__shop">{salon}</p>
          </div>
          <button type="button" className="sa-top__cal" aria-label={`${titles.mine}: ${bookings.length}`} onClick={() => move('mine')}>
            <Glyph name="calendar" />{bookings.length > 0 && <i>{bookings.length}</i>}
          </button>
        </div>
      )}
      tabs={[
        { id: 'services', icon: 'cut', label: t('الخدمات', 'Services') },
        { id: 'book', icon: 'calendar', label: t('الموعد', 'Time') },
        { id: 'mine', icon: 'user', label: t('حجوزاتي', 'Bookings'), badge: bookings.length },
      ]}>
      {nav.tab === 'services' && (
        <>
          <div className="sa-hero">
            <div>
              <p className="sa-hero__title">{t(<>وقتك لنفسك،<br />وموعدك محفوظ</>, <>Your time,<br />saved for you</>)}</p>
              <p className="sa-hero__hours"><i />{t('نستقبلكِ من 11 ص إلى 8 م', 'Open 11 AM to 8 PM')}</p>
            </div>
            <Vanity />
          </div>
          {next && (
            <button type="button" className="sa-next" onClick={() => move('mine')}>
              <span className="sa-face sa-face--s"><Portrait id={next.who} /></span>
              <span>
                <small>{t('موعدك القادم', 'Your next visit')}</small>
                <b>{dateOf(next.day)} · <bdi>{clock(next.time)}</bdi></b>
              </span>
              <i aria-hidden="true"><Glyph name="back" /></i>
            </button>
          )}
          <p className="sa-h">{t('اختاري خدمتك', 'Choose a service')}</p>
          <div className="sa-grid">
            {services.map((item, i) => (
              <button key={item.id} type="button" className={`sa-service sa-tone--${item.id}`} style={{ '--i': i }} onClick={() => choose(item.id)}>
                <span className="sa-service__art"><ServiceArt id={item.id} /></span>
                <b>{item.name}</b>
                <small>{mins(item.mins)}</small>
                <span className="sa-service__foot">
                  <strong>{money(item.price)}</strong>
                  <span aria-hidden="true">+</span>
                </span>
              </button>
            ))}
          </div>
        </>
      )}
      {nav.tab === 'book' && !summary && (
        <>
          <div className="sa-picked">
            <span className={`sa-picked__art sa-tone--${picked.id}`}><ServiceArt id={picked.id} /></span>
            <span>
              <b>{picked.name}</b>
              <small>{mins(picked.mins)} · {money(picked.price)}</small>
            </span>
            <button type="button" onClick={() => move('services')}>{t('تغيير', 'Change')}</button>
          </div>
          <p className="sa-h">{t('المختصة', 'Specialist')}</p>
          <div className="sa-people" role="group" aria-label={t('المختصة', 'Specialist')}>
            {people.map((p) => (
              <button key={p.id} type="button" aria-pressed={who === p.id} onClick={() => pickWho(p.id)}>
                <span className="sa-face"><Portrait id={p.id} /></span>
                <b>{p.first}</b>
                <small>{freeText(free(p.id))}</small>
              </button>
            ))}
          </div>
          <p className="sa-h">{t('اليوم', 'Day')} <span>{t('ديسمبر', 'December')}</span></p>
          <div className="sa-days" role="group" aria-label={t('اليوم', 'Day')}>
            {days.map((d) => (
              <button key={d.id} type="button" aria-pressed={day === d.id} onClick={() => pickDay(d.id)}>
                <small>{d.short}</small>
                <b>{d.date}</b>
              </button>
            ))}
          </div>
          <p className="sa-h">{t('الساعة', 'Time')}</p>
          <div className="sa-slots" role="group" aria-label={t('الساعة', 'Time')} key={`${who}-${day}`}>
            {SLOTS.map((slot, i) => (
              <button key={slot} type="button" style={{ '--i': i }} aria-pressed={time === slot} disabled={taken(who, day, slot)} onClick={() => setTime(slot)}>{clock(slot)}</button>
            ))}
          </div>
          <div className="sa-dock">
            <Button disabled={!time} onClick={() => nav.open('summary')}>
              {time ? `${t('متابعة', 'Continue')} · ${money(picked.price)}` : t('اختاري الساعة للمتابعة', 'Pick a time to continue')}
            </Button>
          </div>
        </>
      )}
      {summary && (
        <>
          <div className="sa-ticket">
            <div className="sa-ticket__head">
              <span className={`sa-ticket__art sa-tone--${picked.id}`}><ServiceArt id={picked.id} /></span>
              <p className="sa-ticket__service">{picked.name}</p>
              <p>{salon}</p>
            </div>
            <dl>
              <div><dt>{t('اليوم', 'Day')}</dt><dd>{dateOf(day)}</dd></div>
              <div><dt>{t('الساعة', 'Time')}</dt><dd><bdi>{clock(time || SLOTS[0])}</bdi></dd></div>
              <div><dt>{t('المدة', 'Duration')}</dt><dd>{mins(picked.mins)}</dd></div>
              <div><dt>{t('المختصة', 'Specialist')}</dt><dd><span className="sa-face sa-face--xs"><Portrait id={who} /></span>{find(people, who).name}</dd></div>
              <div className="sa-ticket__total"><dt>{t('الإجمالي', 'Total')}</dt><dd>{money(picked.price)}</dd></div>
            </dl>
          </div>
          <button type="button" className="sa-switch" aria-pressed={remind} onClick={() => setRemind(!remind)}>
            <span>
              <b>{t('تذكير قبل الموعد بساعتين', 'Remind me 2 hours before')}</b>
              <small>{t('الدفع في الصالون بعد الخدمة', 'Pay at the salon after your visit')}</small>
            </span>
            <i aria-hidden="true" />
          </button>
          <div className="sa-dock">
            <Button onClick={confirm}>{t('تأكيد الحجز', 'Confirm booking')}</Button>
          </div>
        </>
      )}
      {nav.tab === 'mine' && (
        <>
          <div role="status" className="sa-status">
            {notice && (
              <p key={notice.text + notice.id} ref={focus} tabIndex={-1} className={notice.id ? 'sa-toast' : 'sa-toast sa-toast--quiet'}>
                <span aria-hidden="true"><Glyph name="check" /></span>{notice.text}
              </p>
            )}
          </div>
          {ordered.length ? (
            <>
              <p className="sa-h">{t('المواعيد القادمة', 'Upcoming')}</p>
              {ordered.map((b) => {
                const item = find(services, b.service)
                return (
                  <article className="sa-booking" key={b.id} data-new={notice?.id === b.id}>
                    <p className="sa-booking__date"><small>{find(days, b.day).short}</small><b>{find(days, b.day).date}</b><small>{month}</small></p>
                    <div className="sa-booking__info">
                      <p><b>{item.name}</b><span>{t('مؤكد', 'Confirmed')}</span></p>
                      <p><bdi>{clock(b.time)}</bdi> · {t('مع', 'with')} {find(people, b.who).first}</p>
                      <p>{money(item.price)}{b.remind && ` · ${t('التذكير مفعّل', 'Reminder on')}`}</p>
                    </div>
                    {asking === b.id ? (
                      <div className="sa-booking__ask" role="group" aria-label={t('تأكيد الإلغاء', 'Confirm cancellation')}>
                        <p>{t('هل تريدين إلغاء هذا الموعد؟', 'Cancel this appointment?')}</p>
                        <button type="button" className="sa-danger" onClick={() => cancel(b.id)}>{t('نعم، ألغِه', 'Yes, cancel')}</button>
                        <button type="button" autoFocus onClick={() => setAsking(null)}>{t('لا، أبقِه', 'Keep it')}</button>
                      </div>
                    ) : (
                      <button type="button" className="sa-booking__cancel" onClick={() => { setAsking(b.id); setNotice(null) }}>{t('إلغاء الحجز', 'Cancel booking')}</button>
                    )}
                  </article>
                )
              })}
            </>
          ) : (
            <div className="sa-empty">
              <EmptyCalendar />
              <b>{t('لا توجد مواعيد قادمة', 'No upcoming bookings')}</b>
              <small>{t('اختاري خدمة، وسنحفظ لك الموعد.', 'Pick a service and we will hold your time.')}</small>
              <Button onClick={() => move('services')}>{t('احجزي خدمة', 'Book a service')}</Button>
            </div>
          )}
          <p className="sa-h">{t('زيارات سابقة', 'Past visits')}</p>
          <div className="sa-picked">
            <span className="sa-picked__art sa-tone--care"><ServiceArt id="care" /></span>
            <span>
              <b>{find(services, 'care').name}</b>
              <small>{t('14 نوفمبر · مع رنا', '14 Nov · with Rana')}</small>
            </span>
            <button type="button" onClick={() => { setWho('rana'); setTime(''); choose('care') }}>{t('احجزي مجددًا', 'Rebook')}</button>
          </div>
        </>
      )}
    </Phone>
  )
}
