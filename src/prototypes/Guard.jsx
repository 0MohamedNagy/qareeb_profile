import { useRef, useState } from 'react'
import { Avatar, Button, Head, Phone, Ring, Row } from './kit.jsx'
import { useNav } from './useNav.js'
import Glyph from './Glyph.jsx'
import { Icon, NightSite, Sent, SitePlan } from './apps/guardArt.jsx'
import './apps/guard.css'

const ltr = (text) => `\u2066${text}\u2069`
// Where each checkpoint sits, in the coordinates of the site plan.
const SPOTS = [{ x: 122, y: 132 }, { x: 48, y: 100 }, { x: 56, y: 32 }, { x: 196, y: 40 }]

export default function Guard({ lang, accent, name }) {
  const t = (ar, en) => (lang === 'ar' ? ar : en)
  const nav = useNav('shift')
  const [duty, setDuty] = useState('before') // before | in | out
  const [done, setDone] = useState([false, false, false, false])
  const [kind, setKind] = useState('door')
  const [level, setLevel] = useState('mid')
  const [note, setNote] = useState('')
  const [sent, setSent] = useState(null)
  const [reports, setReports] = useState(0)
  const [reminders, setReminders] = useState([])
  const takeFocus = useRef(false)

  const inside = duty === 'in'
  const count = done.filter(Boolean).length
  const next = done.indexOf(false)
  const points = [
    [t('البوابة الرئيسية', 'Main gate'), '22:00', t('سجلّ الزوار وقفل البوابة الجانبية', 'Visitor log and side gate lock')],
    [t('موقف السيارات', 'Car park'), '22:15', t('الإنارة والسيارات المتروكة', 'Lighting and vehicles left behind')],
    [t('المخزن الخلفي', 'Back store'), '22:30', t('الأبواب والأقفال وكاميرا المدخل', 'Doors, locks and entrance camera')],
    [t('غرفة الكهرباء', 'Power room'), '22:45', t('الباب مغلق ولا رائحة احتراق', 'Door shut, no smell of burning')],
  ]
  const site = t('مجمّع النخيل الإداري', 'Al Nakheel Business Park')
  const week = [
    { id: 'wed', day: t('الأربعاء', 'Wednesday'), date: '2', month: t('ديسمبر', 'Dec'), site: t('مستودعات المرفأ', 'Al Marfa Warehouses'), gate: t('بوابة الشحن', 'Loading gate'), time: '14:00 – 22:00' },
    { id: 'thu', day: t('الخميس', 'Thursday'), date: '3', month: t('ديسمبر', 'Dec'), site, gate: t('بوابة 1', 'Gate 1'), time: '22:00 – 06:00' },
  ]
  const opened = week.find((shift) => shift.id === nav.detail)
  const kinds = [
    ['door', 'door', t('باب مفتوح', 'Open door')],
    ['visitor', 'visitor', t('زائر', 'Visitor')],
    ['fault', 'fault', t('عطل', 'Fault')],
    ['other', 'other', t('أخرى', 'Other')],
  ]
  const levels = [['low', t('عادية', 'Low')], ['mid', t('متوسطة', 'Medium')], ['high', t('عاجلة', 'Urgent')]]
  const labelOf = (list, id) => list.find((item) => item[0] === id).at(-1)
  const place = t('المخزن الخلفي', 'Back store')

  const titles = { shift: t('نوبة اليوم', 'Today’s shift'), round: t('الجولة التفقدية', 'Patrol round'), report: t('بلاغ جديد', 'New report') }
  const dutyLabel = { before: t('لم تبدأ', 'Not started'), in: t('داخل النوبة', 'On shift'), out: t('انتهت', 'Ended') }[duty]

  const focusResult = (element) => {
    if (element && takeFocus.current) {
      takeFocus.current = false
      element.focus({ preventScroll: true })
    }
  }
  const urgent = () => {
    if (sent) setNote('')
    setSent(null)
    setLevel('high')
    nav.go('report')
  }
  const send = () => {
    takeFocus.current = true
    setSent({ number: ltr(`#0${147 + reports}`), kind, level, note: note.trim() })
    setReports(reports + 1)
  }
  const again = () => {
    setSent(null)
    setNote('')
    setKind('door')
    setLevel('mid')
  }

  return (
    <Phone lang={lang} accent={accent} name={name} nav={nav} title={opened ? `${opened.day} ${opened.date} ${opened.month}` : titles[nav.tab]}
      subtitle={opened ? t('نوبة قادمة', 'Upcoming shift') : site}
      header={nav.tab === 'shift' && (
        <div className="ng-top">
          <Avatar text={t('م', 'M')} />
          <div>
            <p className="ng-top__hello">{t('مساء الخير', 'Good evening')}</p>
            <p className="ng-top__name">{t('محمود عادل', 'Mahmoud Adel')}</p>
          </div>
          <button type="button" className="ng-top__alert" aria-label={t('بلاغ عاجل', 'Urgent report')} onClick={urgent}>
            <Icon name="alert" /><span>{t('عاجل', 'Urgent')}</span>
          </button>
        </div>
      )}
      tabs={[
        { id: 'shift', icon: 'shift', label: t('النوبة', 'Shift') },
        { id: 'round', icon: 'route', label: t('الجولة', 'Round'), badge: points.length - count },
        { id: 'report', icon: 'flag', label: t('بلاغ', 'Report') },
      ]}>
      {nav.tab === 'shift' && !opened && (
        <>
          <section className="ng-hero" aria-label={titles.shift}>
            <div className="ng-hero__text">
              <p className="ng-hero__row">
                <span>{t('نوبة الليلة', 'Tonight’s shift')}</span>
                <span className="ng-status" data-duty={duty}><i />{dutyLabel}</span>
              </p>
              <p className="ng-hero__time" dir="ltr">22:00 – 06:00</p>
              <p className="ng-hero__site"><Glyph name="pin" />{site} · {t('بوابة 3', 'Gate 3')}</p>
            </div>
            <NightSite on={inside} />
          </section>
          <button type="button" className={inside ? 'ng-punch is-out' : 'ng-punch'} onClick={() => setDuty(inside ? 'out' : 'in')}>
            <span><Icon name={inside ? 'leave' : 'enter'} /></span>
            <b>{inside ? t('تسجيل الانصراف', 'Check out') : t('تسجيل الحضور', 'Check in')}</b>
            <small>{inside ? t('بضغطة واحدة عند التسليم', 'One tap at handover') : t('أنت عند بوابة 3', 'You are at Gate 3')}</small>
          </button>
          {duty !== 'before' && (
            <p className="ng-log" role="status" key={duty}>
              <Glyph name="check" />
              {inside ? t('تم تسجيل حضورك الساعة 21:41', 'Checked in at 21:41') : t('تم تسجيل انصرافك الساعة 21:41', 'Checked out at 21:41')}
            </p>
          )}
          <div className="ng-stats">
            <button type="button" onClick={() => nav.go('round')}>
              <Ring value={count} max={points.length} size={34} label={t('تقدّم الجولة', 'Round progress')}><span dir="ltr">{count}/{points.length}</span></Ring>
              <span><b>{t('الجولة', 'Round')}</b><small>{next < 0 ? t('اكتملت', 'Complete') : t(`التالية ${points[next][1]}`, `Next ${points[next][1]}`)}</small></span>
            </button>
            <button type="button" onClick={() => nav.go('report')}>
              <span className="ng-stats__num">{reports}</span>
              <span><b>{t('البلاغات', 'Reports')}</b><small>{t('هذه الليلة', 'Tonight')}</small></span>
            </button>
          </div>
          <Head>{t('النوبات القادمة', 'Coming up')}</Head>
          {week.map((shift) => (
            <Row key={shift.id} lead={<span className="ng-date"><b>{shift.date}</b><i>{shift.month}</i></span>} title={shift.day}
              text={<><span className="ng-line">{shift.site}</span><span className="ng-line" dir="ltr">{shift.time}</span></>}
              end={<span className="ng-chevron"><Glyph name="back" /></span>} onClick={() => nav.open(shift.id)} />
          ))}
        </>
      )}
      {opened && (
        <>
          <section className="ng-hero">
            <div className="ng-hero__text">
              <p className="ng-hero__row"><span>{opened.gate}</span><span className="ng-status">{t('8 ساعات', '8 hours')}</span></p>
              <p className="ng-hero__time" dir="ltr">{opened.time}</p>
              <p className="ng-hero__site"><Glyph name="pin" />{opened.site}</p>
            </div>
            <NightSite />
          </section>
          <button type="button" className="ng-remind" aria-pressed={reminders.includes(opened.id)}
            onClick={() => setReminders((old) => (old.includes(opened.id) ? old.filter((id) => id !== opened.id) : [...old, opened.id]))}>
            <Icon name="bell" />
            <span>{t('ذكّرني قبل النوبة بساعة', 'Remind me an hour before')}</span>
            <i />
          </button>
          <Head>{t('تعليمات الموقع', 'Site instructions')}</Head>
          <Row lead={<Icon name="radio" />} title={t('استلام الزي وجهاز اللاسلكي', 'Collect uniform and radio')} text={t('من مشرف النوبة', 'From the shift lead')} />
          <Row lead={<Icon name="book" />} title={t('تسجيل الزوار', 'Log visitors')} text={t('كل دخول وخروج', 'Every entry and exit')} />
          <Row lead={<Icon name="gate" />} title={t('الحضور قبل الموعد', 'Arrive early')} text={t('بربع ساعة لتسلّم الموقع', '15 minutes ahead for handover')} />
          <Head>{t('مشرف النوبة', 'Shift lead')}</Head>
          <Row lead={<Avatar text={t('خ', 'K')} size={32} />} title={t('خالد منصور', 'Khaled Mansour')} text={t('يستقبلك عند البوابة', 'Meets you at the gate')} />
        </>
      )}
      {nav.tab === 'round' && (
        <>
          <div className="ng-plan">
            <div className="ng-plan__map" role="img" aria-label={t(`مخطط الموقع: تم فحص ${count} من ${points.length} نقاط`, `Site plan: ${count} of ${points.length} points checked`)}>
              <SitePlan done={done} next={next} />
              {SPOTS.map((spot, i) => (
                <span key={i} className="ng-pin" data-state={done[i] ? 'done' : i === next ? 'next' : 'todo'}
                  style={{ left: `${(spot.x / 244) * 100}%`, top: `${(spot.y / 160) * 100}%` }}>
                  {done[i] ? <Glyph name="check" /> : i + 1}
                </span>
              ))}
            </div>
            <div className="ng-plan__foot">
              <Ring value={count} max={points.length} size={46} label={t('تقدّم الجولة', 'Round progress')}><span dir="ltr">{count}/{points.length}</span></Ring>
              <p>
                <small>{next < 0 ? t('اكتملت الجولة', 'Round complete') : t('النقطة التالية', 'Next checkpoint')}</small>
                <b>{next < 0 ? t('كل النقاط مفحوصة', 'Every point checked') : points[next][0]}</b>
              </p>
            </div>
          </div>
          <ol className="ng-points">
            {points.map(([point, time, task], i) => (
              <li key={point} data-done={done[i]}>
                <button type="button" aria-pressed={done[i]} onClick={() => setDone(done.map((old, n) => (n === i ? !old : old)))}>
                  <span className="ng-points__mark">{done[i] ? <Glyph name="check" /> : i + 1}</span>
                  <span className="ng-points__text"><b>{point}</b><small>{task}</small></span>
                  <span className="ng-points__time">{done[i] ? t('تم', 'Done') : <bdi dir="ltr">{time}</bdi>}</span>
                </button>
              </li>
            ))}
          </ol>
          {next < 0 && (
            <div className="ng-complete" role="status">
              <p><b>{t('اكتملت الجولة', 'Round complete')}</b><small>{t('فُحصت النقاط الأربع كلها', 'All four points are checked')}</small></p>
              <button type="button" onClick={() => setDone(done.map(() => false))}>{t('جولة جديدة', 'New round')}</button>
            </div>
          )}
        </>
      )}
      {nav.tab === 'report' && (sent ? (
        <div className="ng-result" ref={focusResult} tabIndex={-1}>
          <Sent />
          <div role="status">
            <b>{t('أُرسل البلاغ إلى المشرف', 'Report sent to the supervisor')}</b>
            <small>{t('رقم البلاغ', 'Report number')} {sent.number}</small>
          </div>
          <dl className="ng-ticket">
            <div><dt>{t('النوع', 'Type')}</dt><dd>{labelOf(kinds, sent.kind)}</dd></div>
            <div><dt>{t('الأهمية', 'Priority')}</dt><dd><span className="ng-level" data-level={sent.level}>{labelOf(levels, sent.level)}</span></dd></div>
            <div><dt>{t('الموقع', 'Location')}</dt><dd>{place}</dd></div>
            <div><dt>{t('المشرف', 'Supervisor')}</dt><dd>{t('خالد منصور', 'Khaled Mansour')}</dd></div>
            {sent.note && <div><dt>{t('التفاصيل', 'Details')}</dt><dd><bdi>{sent.note}</bdi></dd></div>}
          </dl>
          <Button ghost onClick={again}>{t('بلاغ آخر', 'Another report')}</Button>
        </div>
      ) : (
        <>
          <Head>{t('نوع البلاغ', 'Report type')}</Head>
          <div className="ng-kinds" role="group" aria-label={t('نوع البلاغ', 'Report type')}>
            {kinds.map(([id, icon, label]) => (
              <button key={id} type="button" aria-pressed={kind === id} onClick={() => setKind(id)}><Icon name={icon} />{label}</button>
            ))}
          </div>
          <Head>{t('الأهمية', 'Priority')}</Head>
          <div className="ng-levels" role="group" aria-label={t('الأهمية', 'Priority')}>
            {levels.map(([id, label]) => (
              <button key={id} type="button" data-level={id} aria-pressed={level === id} onClick={() => setLevel(id)}><i />{label}</button>
            ))}
          </div>
          <div className="ng-where">
            <span><Glyph name="pin" /></span>
            <p><small>{t('الموقع', 'Location')}</small><b>{place}</b><small>{site}</small></p>
          </div>
          <label className="ng-note">
            <span>{t('تفاصيل إضافية (اختياري)', 'More details (optional)')}</span>
            <textarea rows="2" maxLength="120" value={note} onChange={(event) => setNote(event.target.value)} placeholder={t('ماذا رأيت؟', 'What did you see?')} />
          </label>
          <button type="button" className="ng-send" data-level={level} onClick={send}>
            {level === 'high' ? t('إرسال بلاغ عاجل', 'Send urgent report') : t('إرسال البلاغ', 'Send report')}
          </button>
        </>
      ))}
    </Phone>
  )
}
