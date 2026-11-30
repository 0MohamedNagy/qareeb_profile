import { useState } from 'react'
import { Button, Card, Check, Chips, Done, Head, Meter, Phone, Row, Tag } from './kit.jsx'
import { useNav } from './useNav.js'
import Glyph from './Glyph.jsx'

export default function Guard({ lang, accent, name }) {
  const t = (ar, en) => (lang === 'ar' ? ar : en)
  const nav = useNav('shift')
  const [inside, setInside] = useState(false)
  const [done, setDone] = useState([true, false, false, false])
  const [kind, setKind] = useState('door')
  const [level, setLevel] = useState('mid')
  const [sent, setSent] = useState(false)
  const count = done.filter(Boolean).length
  const points = [
    [t('البوابة الرئيسية', 'Main gate'), '22:00'],
    [t('موقف السيارات', 'Car park'), '23:00'],
    [t('المخزن الخلفي', 'Back store'), '00:00'],
    [t('غرفة الكهرباء', 'Power room'), '01:00'],
  ]
  const week = [
    ['mon', t('الأحد', 'Sunday'), t('موقع تجريبي أ', 'Sample site A'), '\u206614:00 – 22:00\u2069'],
    ['tue', t('الاثنين', 'Monday'), t('موقع تجريبي ب', 'Sample site B'), '\u206622:00 – 06:00\u2069'],
  ]
  const opened = week.find(([id]) => id === nav.detail)

  const titles = { shift: t('نوبة اليوم', 'Today’s shift'), round: t('الجولة التفقدية', 'Patrol round'), report: t('بلاغ جديد', 'New report') }

  return (
    <Phone lang={lang} accent={accent} name={name} nav={nav} title={opened ? opened[1] : titles[nav.tab]}
      tabs={[
        { id: 'shift', icon: 'shift', label: t('النوبة', 'Shift') },
        { id: 'round', icon: 'route', label: t('الجولة', 'Round'), badge: points.length - count },
        { id: 'report', icon: 'flag', label: t('بلاغ', 'Report') },
      ]}>
      {nav.tab === 'shift' && !opened && (
        <>
          <Card tone="solid">
            <Tag>{inside ? t('داخل النوبة', 'On shift') : t('لم تبدأ', 'Not started')}</Tag>
            <p className="px-big" dir="ltr">22:00 – 06:00</p>
            <p><Glyph name="pin" /> {t('موقع تجريبي أ · بوابة 3', 'Sample site A · Gate 3')}</p>
          </Card>
          <Button onClick={() => setInside(!inside)} ghost={inside}>
            {inside ? t('تسجيل الانصراف', 'Check out') : t('تسجيل الحضور', 'Check in')}
          </Button>
          {inside && <p className="px-note" role="status">{t('تم تسجيل حضورك الساعة 21:54', 'Checked in at 21:54')}</p>}
          <Head>{t('النوبات القادمة', 'Coming up')}</Head>
          {week.map(([id, day, site, time]) => (
            <Row key={id} lead={<Glyph name="calendar" />} title={day} text={`${site} · ${time}`} onClick={() => nav.open(id)} />
          ))}
        </>
      )}
      {opened && (
        <>
          <Card>
            <p className="px-big" dir="ltr">{opened[3]}</p>
            <p>{opened[2]}</p>
          </Card>
          <Head>{t('تعليمات الموقع', 'Site instructions')}</Head>
          <Row title={t('استلام الزي والجهاز', 'Collect uniform and radio')} text={t('من مشرف النوبة', 'From the shift lead')} />
          <Row title={t('تسجيل الزوار', 'Log visitors')} text={t('كل دخول وخروج', 'Every entry and exit')} />
        </>
      )}
      {nav.tab === 'round' && (
        <>
          <Card>
            <p className="px-split"><b>{t('نقاط التفتيش', 'Checkpoints')}</b><span dir="ltr">{count} / {points.length}</span></p>
            <Meter value={count} max={points.length} label={t('تقدّم الجولة', 'Round progress')} />
          </Card>
          {points.map(([point, time], i) => (
            <Check key={point} title={point} text={time} checked={done[i]} onChange={(on) => setDone(done.map((old, n) => (n === i ? on : old)))} />
          ))}
          {count === points.length && <p className="px-note" role="status">{t('اكتملت الجولة', 'Round complete')}</p>}
        </>
      )}
      {nav.tab === 'report' && (sent ? (
        <Done title={t('أُرسل البلاغ إلى المشرف', 'Report sent to the supervisor')} text={t('رقم تجريبي \u2066#0147\u2069', 'Sample number #0147')}>
          <Button ghost onClick={() => setSent(false)}>{t('بلاغ آخر', 'Another report')}</Button>
        </Done>
      ) : (
        <>
          <Head>{t('نوع البلاغ', 'Type')}</Head>
          <Chips label={t('نوع البلاغ', 'Type')} value={kind} onChange={setKind}
            options={[['door', t('باب مفتوح', 'Open door')], ['visitor', t('زائر', 'Visitor')], ['fault', t('عطل', 'Fault')], ['other', t('أخرى', 'Other')]]} />
          <Head>{t('الأهمية', 'Priority')}</Head>
          <Chips label={t('الأهمية', 'Priority')} value={level} onChange={setLevel}
            options={[['low', t('عادية', 'Low')], ['mid', t('متوسطة', 'Medium')], ['high', t('عاجلة', 'Urgent')]]} />
          <Card tone={level === 'high' ? 'warn' : undefined}>
            <p><b>{t('الموقع', 'Location')}</b></p>
            <p>{t('المخزن الخلفي · موقع تجريبي أ', 'Back store · Sample site A')}</p>
          </Card>
          <Button onClick={() => setSent(true)}>{t('إرسال البلاغ', 'Send report')}</Button>
        </>
      ))}
    </Phone>
  )
}
