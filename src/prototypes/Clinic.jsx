import { useState } from 'react'
import { Button, Check, Phone, Ring, Stepper } from './kit.jsx'
import { useNav } from './useNav.js'
import Glyph from './Glyph.jsx'
import { Doctor, Notes, Pill, TimeOfDay } from './apps/clinicArt.jsx'
import './apps/clinic.css'

export default function Clinic({ lang, accent, name }) {
  const t = (ar, en) => (lang === 'ar' ? ar : en)
  const nav = useNav('home')
  const [taken, setTaken] = useState([true, false, false])
  const [readings, setReadings] = useState([128, 122, 131, 119, 124])
  const [value, setValue] = useState(120)
  const [saved, setSaved] = useState(null)
  const [asked, setAsked] = useState([])
  const [own, setOwn] = useState([])
  const [draft, setDraft] = useState('')
  const [ready, setReady] = useState([false, false, false])
  const meds = [
    { art: 'softgel', part: 'morning', name: t('فيتامين د', 'Vitamin D'), time: t('8:00 ص', '8:00 AM'), how: t('قرص بعد الإفطار', 'One, after breakfast') },
    { art: 'tablet', part: 'noon', name: t('دواء الضغط', 'Blood pressure medicine'), time: t('2:00 م', '2:00 PM'), how: t('قرص بعد الغداء', 'One, after lunch') },
    { art: 'capsule', part: 'night', name: t('فيتامين ب المركب', 'Vitamin B complex'), time: t('9:00 م', '9:00 PM'), how: t('كبسولة بعد العشاء', 'One capsule, after dinner') },
  ]
  const steps = [
    [t('أحضر أحدث التحاليل', 'Bring your latest test results'), t('النسخة الورقية أو صورة واضحة', 'On paper or as a clear photo')],
    [t('سجّل قياسًا كل يوم', 'Log a reading every day'), t('لتطّلع الطبيبة على قياساتك', 'So your doctor can look through them')],
    [t('دوّن أسئلتك', 'Write down your questions'), t('لتجدها جاهزة أثناء الزيارة', 'So they are ready during the visit')],
  ]
  const questions = [
    t('هل يمكنني تغيير موعد الجرعة؟', 'Can I move a dose to another time?'),
    t('متى أعيد التحليل؟', 'When should I repeat the test?'),
    t('هل يمكنني ممارسة الرياضة؟', 'Is it fine for me to exercise?'),
  ]
  const days = ['25/11', '26/11', '27/11', '28/11', '29/11']
  const count = taken.filter(Boolean).length
  const next = taken.indexOf(false)
  const total = asked.length + own.length
  const visit = nav.detail === 'visit'
  const titles = { home: t('اليوم', 'Today'), meds: t('أدوية اليوم', 'Today’s medicines'), log: t('القياسات', 'Readings'), ask: t('أسئلتي للطبيبة', 'Questions for the doctor') }
  const doctor = t('د. هالة منصور', 'Dr. Hala Mansour')
  const clinic = t('عيادة النخيل', 'Al Nakheel Clinic')
  const when = t('الخميس 3 ديسمبر · 11:30 ص', 'Thu 3 Dec · 11:30 AM')
  const of = (a, b) => t(`${a} من ${b}`, `${a} of ${b}`)
  const take = (i, on) => setTaken((old) => old.map((was, n) => (n === i ? on : was)))
  const move = (tab) => { setSaved(null); nav.go(tab) }
  // Several readings can be saved today: only the latest carries the label.
  const dayOf = (i) => days[i] ?? (i === readings.length - 1 ? t('اليوم', 'Today') : '')

  // The chart shows the last six readings, on a scale that follows them.
  const shown = readings.slice(-6)
  const first = readings.length - shown.length
  const low = Math.floor((Math.min(...shown) - 6) / 10) * 10
  const high = Math.ceil((Math.max(...shown) + 8) / 10) * 10
  const x = (i) => 34 + (shown.length > 1 ? (i * 190) / (shown.length - 1) : 95)
  const y = (r) => 104 - ((r - low) / (high - low)) * 90
  const line = shown.map((r, i) => `${i ? 'L' : 'M'}${x(i)} ${y(r)}`).join(' ')
  const latest = readings.at(-1)
  const change = latest - readings.at(-2)
  const changeText = change === 0 ? t('مثل القياس السابق', 'Same as the previous one')
    : t(`${change > 0 ? 'أعلى' : 'أقل'} من السابق بمقدار ${Math.abs(change)}`, `${Math.abs(change)} ${change > 0 ? 'higher' : 'lower'} than the previous one`)

  const add = (event) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text || own.includes(text)) return
    setOwn((old) => [...old, text])
    setDraft('')
  }

  return (
    <Phone lang={lang} accent={accent} name={name} nav={{ ...nav, go: move }} title={visit ? t('الزيارة القادمة', 'Next visit') : titles[nav.tab]}
      subtitle={clinic}
      header={nav.tab === 'home' && (
        <div className="cl-top">
          <span className="cl-top__me" aria-hidden="true">{t('ك', 'K')}</span>
          <div>
            <p className="cl-top__hello">{t('صباح الخير، كريم', 'Good morning, Karim')}</p>
            <p className="cl-top__brand">{name} · {clinic}</p>
          </div>
        </div>
      )}
      tabs={[
        { id: 'home', icon: 'home', label: t('اليوم', 'Today') },
        { id: 'meds', icon: 'pill', label: t('الأدوية', 'Meds'), badge: meds.length - count },
        { id: 'log', icon: 'chart', label: t('القياسات', 'Readings') },
        { id: 'ask', icon: 'ask', label: t('أسئلتي', 'Ask') },
      ]}>
      {nav.tab === 'home' && !visit && (
        <>
          <div className="cl-visit">
            <p className="cl-visit__head"><span>{t('الزيارة القادمة', 'Next visit')}</span><b>{t('بعد 3 أيام', 'In 3 days')}</b></p>
            <div className="cl-visit__who">
              <span className="cl-face"><Doctor /></span>
              <p><b>{doctor}</b><small>{t('طبيبة باطنة · زيارة متابعة', 'Internal medicine · follow-up')}</small></p>
            </div>
            <p className="cl-visit__when"><Glyph name="calendar" />{when}</p>
            <button type="button" onClick={() => nav.open('visit')}>{t('تعليمات قبل الزيارة', 'Before you come')}</button>
          </div>
          <div className="cl-dose">
            <Ring value={count} max={meds.length} size={58} label={t('الجرعات المأخوذة', 'Doses taken')}><bdi dir="ltr">{count}/{meds.length}</bdi></Ring>
            <button type="button" className="cl-dose__text" onClick={() => move('meds')}>
              {next < 0 ? (
                <><small>{t('أدوية اليوم', 'Today’s medicines')}</small><b>{t('أخذت كل جرعات اليوم', 'All doses taken')}</b></>
              ) : (
                <><small>{t('الجرعة التالية', 'Next dose')} · <bdi>{meds[next].time}</bdi></small><b>{meds[next].name}</b></>
              )}
            </button>
            {next >= 0 && (
              <button type="button" className="cl-dose__take" aria-label={`${t('سجّل أخذ', 'Mark as taken')}: ${meds[next].name}`} onClick={() => take(next, true)}><Glyph name="check" /></button>
            )}
          </div>
          <div className="cl-tiles">
            <button type="button" onClick={() => move('log')}>
              <small>{t('آخر ضغط انقباضي', 'Last systolic')}</small>
              <b>{latest}</b>
              <svg viewBox="0 0 100 28" aria-hidden="true">
                <polyline points={shown.map((r, i) => `${4 + (i * 92) / (shown.length - 1)},${24 - ((r - low) / (high - low)) * 20}`).join(' ')} />
              </svg>
            </button>
            <button type="button" onClick={() => move('ask')}>
              <small>{t('أسئلتي للزيارة', 'My questions')}</small>
              <b>{total}</b>
              <span>{total ? t('جاهزة للزيارة', 'Ready to ask') : t('أضف أول سؤال', 'Add your first')}</span>
            </button>
          </div>
        </>
      )}
      {visit && (
        <>
          <div className="cl-visit cl-visit--plain">
            <div className="cl-visit__who">
              <span className="cl-face"><Doctor /></span>
              <p><b>{doctor}</b><small>{clinic} · {t('الدور الثاني، غرفة 4', '2nd floor, room 4')}</small></p>
            </div>
            <p className="cl-visit__when"><Glyph name="calendar" />{when}</p>
          </div>
          <p className="cl-h"><span>{t('استعدادك للزيارة', 'Getting ready')}</span><span role="status">{of(ready.filter(Boolean).length, steps.length)}</span></p>
          <div className="cl-prep">
            {steps.map(([title, text], i) => (
              <button key={title} type="button" aria-pressed={ready[i]} onClick={() => setReady(ready.map((was, n) => (n === i ? !was : was)))}>
                <span aria-hidden="true">{ready[i] ? <Glyph name="check" /> : i + 1}</span>
                <span><b>{title}</b><small>{text}</small></span>
              </button>
            ))}
          </div>
          <Button onClick={() => move('ask')}>{t('أضف سؤالًا للطبيبة', 'Add a question')}</Button>
        </>
      )}
      {nav.tab === 'meds' && (
        <>
          <div className="cl-progress">
            <Ring value={count} max={meds.length} size={70} label={t('الجرعات المأخوذة', 'Doses taken')}><bdi dir="ltr">{count}/{meds.length}</bdi></Ring>
            <p role="status">
              <b>{next < 0 ? t('اكتملت أدوية اليوم', 'All done for today') : t(`أخذت ${of(count, meds.length)}`, `${of(count, meds.length)} taken`)}</b>
              <small>{next < 0 ? t('نذكّرك بجرعة الغد في موعدها', 'We will remind you tomorrow') : <>{t('التالية الساعة', 'Next at')} <bdi>{meds[next].time}</bdi></>}</small>
            </p>
          </div>
          <ol className="cl-day">
            {meds.map((med, i) => (
              <li key={med.name} data-done={taken[i]}>
                <span className="cl-day__time"><i><TimeOfDay id={med.part} /></i><bdi>{med.time}</bdi></span>
                <button type="button" aria-pressed={taken[i]} onClick={() => take(i, !taken[i])}>
                  <span className="cl-day__pill"><Pill id={med.art} /></span>
                  <span><b>{med.name}</b><small>{med.how}</small></span>
                  <span className="cl-tick" aria-hidden="true"><Glyph name="check" /></span>
                </button>
              </li>
            ))}
          </ol>
          <p className="cl-note">{t('اضغط على الدواء بعد أخذه.', 'Tap a medicine once you have taken it.')}</p>
        </>
      )}
      {nav.tab === 'log' && (
        <>
          <div className="cl-chart">
            <p className="cl-chart__head">
              <span><small>{t('ضغط الدم الانقباضي', 'Systolic blood pressure')}</small><b>{latest} <i>mmHg</i></b></span>
              <span>{changeText}</span>
            </p>
            <svg viewBox="0 0 240 124" role="img" aria-label={`${t('القياسات الأخيرة', 'Recent readings')}: ${shown.map((r, i) => `${days[first + i] ?? t('اليوم', 'Today')} ${r}`).join(t('، ', ', '))}`}>
              {[low, (low + high) / 2, high].map((g) => (
                <g key={g}><path className="cl-chart__grid" d={`M22 ${y(g)}H236`} /><text x="0" y={y(g) + 3}>{g}</text></g>
              ))}
              <g key={readings.length}>
                <path className="cl-chart__area" d={`${line}L${x(shown.length - 1)} 104L${x(0)} 104Z`} />
                <path className="cl-chart__line" d={line} pathLength="100" />
                {shown.map((r, i) => (
                  <g key={first + i} className={i === shown.length - 1 ? 'cl-chart__dot cl-chart__dot--last' : 'cl-chart__dot'}>
                    <circle cx={x(i)} cy={y(r)} r={i === shown.length - 1 ? 5 : 3.5} />
                    <text className="cl-chart__value" x={x(i)} y={y(r) - 8}>{r}</text>
                  </g>
                ))}
              </g>
              {shown.map((_, i) => (
                <text key={first + i} className="cl-chart__day" x={x(i)} y="120">{dayOf(first + i)}</text>
              ))}
            </svg>
          </div>
          <div className="cl-new">
            <p><b>{t('قياس جديد', 'New reading')}</b><small>mmHg</small></p>
            <Stepper label={t('القيمة', 'Value')} value={value} min={90} max={170} onChange={(v) => { setValue(v); setSaved(null) }} />
          </div>
          <Button onClick={() => { setReadings([...readings, value]); setSaved(value) }}>{t('حفظ القياس', 'Save reading')}</Button>
          <div role="status">
            {saved !== null && <p className="cl-saved" key={readings.length}><Glyph name="check" />{t(`حُفظ القياس ${saved} وأُضيف إلى الرسم`, `Reading ${saved} saved and added to the chart`)}</p>}
          </div>
        </>
      )}
      {nav.tab === 'ask' && (
        <>
          <div className="cl-askhead">
            <div>
              <p role="status"><b>{total ? t(`الأسئلة الجاهزة: ${total}`, `${total} ready for your visit`) : t('جهّز أسئلتك', 'Prepare your questions')}</b></p>
              <p>{t('تجدها أمامك يوم الخميس.', 'Have them with you on Thursday.')}</p>
            </div>
            <Notes />
          </div>
          <form className="cl-form" onSubmit={add}>
            <input type="text" value={draft} maxLength={80} aria-label={t('سؤالك للطبيبة', 'Your question')} placeholder={t('اكتب سؤالك…', 'Type your question…')} onChange={(e) => setDraft(e.target.value)} />
            <button type="submit" disabled={!draft.trim()}>{t('أضف', 'Add')}</button>
          </form>
          {own.map((q) => (
            <div className="cl-own" key={q}>
              <p dir="auto">{q}</p>
              <button type="button" aria-label={`${t('حذف', 'Remove')}: ${q}`} onClick={() => setOwn(own.filter((other) => other !== q))}>×</button>
            </div>
          ))}
          <p className="cl-h"><span>{t('أسئلة مقترحة', 'Suggested questions')}</span></p>
          {questions.map((q, i) => (
            <Check key={q} title={q} checked={asked.includes(i)} onChange={(on) => setAsked(on ? [...asked, i] : asked.filter((n) => n !== i))} />
          ))}
        </>
      )}
    </Phone>
  )
}
