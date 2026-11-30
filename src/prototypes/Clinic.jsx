import { useState } from 'react'
import { Button, Card, Check, Head, Meter, Phone, Row, Stepper, Tag } from './kit.jsx'
import { useNav } from './useNav.js'
import Glyph from './Glyph.jsx'

export default function Clinic({ lang, accent, name }) {
  const t = (ar, en) => (lang === 'ar' ? ar : en)
  const nav = useNav('home')
  const [taken, setTaken] = useState([true, false, false])
  const [readings, setReadings] = useState([128, 122, 131, 119, 124])
  const [value, setValue] = useState(120)
  const [asked, setAsked] = useState([])
  const meds = [
    [t('دواء تجريبي أ', 'Sample medicine A'), t('8 صباحًا بعد الأكل', '8 am, after food')],
    [t('دواء تجريبي ب', 'Sample medicine B'), t('2 ظهرًا', '2 pm')],
    [t('دواء تجريبي ج', 'Sample medicine C'), t('9 مساءً', '9 pm')],
  ]
  const questions = [t('هل يمكنني تغيير موعد الجرعة؟', 'Can I move a dose?'), t('متى أعيد التحليل؟', 'When do I repeat the test?'), t('هل يمكنني ممارسة الرياضة؟', 'Is exercise fine?')]
  const count = taken.filter(Boolean).length
  const visit = nav.detail === 'visit'
  const titles = { home: t('اليوم', 'Today'), meds: t('الأدوية', 'Medicines'), log: t('القياسات', 'Readings'), ask: t('أسئلتي', 'My questions') }

  return (
    <Phone lang={lang} accent={accent} name={name} nav={nav} title={visit ? t('الزيارة القادمة', 'Next visit') : titles[nav.tab]}
      subtitle={t('عيادة تجريبية', 'Sample clinic')}
      tabs={[
        { id: 'home', icon: 'home', label: t('اليوم', 'Today') },
        { id: 'meds', icon: 'pill', label: t('الأدوية', 'Meds'), badge: meds.length - count },
        { id: 'log', icon: 'chart', label: t('القياسات', 'Log') },
        { id: 'ask', icon: 'ask', label: t('أسئلة', 'Ask') },
      ]}>
      {nav.tab === 'home' && !visit && (
        <>
          <Card tone="solid">
            <Tag>{t('الزيارة القادمة', 'Next visit')}</Tag>
            <p className="px-big">{t('الخميس 11:30', 'Thursday 11:30')}</p>
            <p>{t('طبيب تجريبي · متابعة', 'Sample doctor · follow-up')}</p>
          </Card>
          <Row lead={<Glyph name="list" />} title={t('تعليمات قبل الزيارة', 'Before you come')} text={t('3 خطوات', '3 steps')} onClick={() => nav.open('visit')} />
          <Row lead={<Glyph name="pill" />} title={t('جرعات اليوم', 'Doses today')} text={`\u2066${count} / ${meds.length}\u2069`} onClick={() => nav.go('meds')} />
          <Row lead={<Glyph name="chart" />} title={t('آخر قياس', 'Latest reading')} text={String(readings.at(-1))} onClick={() => nav.go('log')} />
        </>
      )}
      {visit && (
        <>
          <Row lead={<span className="px-num">1</span>} title={t('أحضر أحدث التحاليل', 'Bring your latest tests')} />
          <Row lead={<span className="px-num">2</span>} title={t('سجّل قياسًا كل يوم', 'Log a reading daily')} />
          <Row lead={<span className="px-num">3</span>} title={t('دوّن أسئلتك', 'Note your questions')} />
          <Button onClick={() => nav.go('ask')}>{t('أضف سؤالًا', 'Add a question')}</Button>
        </>
      )}
      {nav.tab === 'meds' && (
        <>
          <Card>
            <p className="px-split"><b>{t('جرعات اليوم', 'Today’s doses')}</b><span dir="ltr">{count} / {meds.length}</span></p>
            <Meter value={count} max={meds.length} label={t('الجرعات المأخوذة', 'Doses taken')} />
          </Card>
          {meds.map(([med, time], i) => (
            <Check key={med} title={med} text={time} checked={taken[i]} onChange={(on) => setTaken(taken.map((old, n) => (n === i ? on : old)))} />
          ))}
        </>
      )}
      {nav.tab === 'log' && (
        <>
          <Card>
            <p><b>{t('قياس تجريبي', 'Sample reading')}</b></p>
            <div className="px-bars" dir="ltr">
              {readings.slice(-6).map((r, i) => <span key={i} style={{ height: `${Math.max(8, r - 80)}%` }}><small>{r}</small></span>)}
            </div>
          </Card>
          <Row title={t('قياس جديد', 'New reading')} end={<Stepper label={t('القيمة', 'Value')} value={value} min={90} max={170} onChange={setValue} />} />
          <Button onClick={() => setReadings([...readings, value])}>{t('حفظ القياس', 'Save reading')}</Button>
        </>
      )}
      {nav.tab === 'ask' && (
        <>
          <Head>{t('اختر سؤالًا لإضافته', 'Tap a question to add it')}</Head>
          {questions.map((q, i) => (
            <Check key={q} title={q} checked={asked.includes(i)} onChange={(on) => setAsked(on ? [...asked, i] : asked.filter((n) => n !== i))} />
          ))}
          <p className="px-note" role="status">
            {asked.length ? t(`الأسئلة الجاهزة للزيارة: ${asked.length}`, `${asked.length} ready for your visit`) : t('لم تُضِف أسئلة بعد', 'No questions yet')}
          </p>
        </>
      )}
    </Phone>
  )
}
