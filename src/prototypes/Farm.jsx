import { useState } from 'react'
import { Button, Card, Check, Head, Meter, Phone, Row, Stepper, Tag } from './kit.jsx'
import { useNav } from './useNav.js'
import Glyph from './Glyph.jsx'

export default function Farm({ lang, accent, name }) {
  const t = (ar, en) => (lang === 'ar' ? ar : en)
  const nav = useNav('plots')
  const [watered, setWatered] = useState([])
  const [minutes, setMinutes] = useState(30)
  const [done, setDone] = useState([false, false, false])
  const [pending, setPending] = useState(0)
  const plots = [
    { id: '1', crop: t('طماطم', 'Tomatoes'), area: 2, dry: true },
    { id: '2', crop: t('خيار', 'Cucumbers'), area: 1, dry: false },
    { id: '3', crop: t('فلفل', 'Peppers'), area: 3, dry: true },
    { id: '4', crop: t('برسيم', 'Clover'), area: 4, dry: false },
  ]
  const tasks = [t('فحص خطوط التنقيط', 'Check the drip lines'), t('رش القطعة 2', 'Spray plot 2'), t('جمع محصول القطعة 4', 'Harvest plot 4')]
  const thirsty = (plot) => plot.dry && !watered.some((w) => w.plot === plot.id)
  const opened = plots.find((plot) => plot.id === nav.detail)
  const label = (plot) => `${t('قطعة', 'Plot')} ${plot.id} · ${plot.crop}`
  const titles = { plots: t('قطع الأرض', 'Plots'), tasks: t('مهام اليوم', 'Today’s tasks'), log: t('السجل', 'Log') }

  const irrigate = () => {
    setWatered((old) => [{ plot: opened.id, minutes }, ...old])
    setPending((n) => n + 1)
  }

  return (
    <Phone lang={lang} accent={accent} name={name} nav={nav} title={opened ? label(opened) : titles[nav.tab]}
      subtitle={t('مزرعة تجريبية', 'Sample farm')}
      tabs={[
        { id: 'plots', icon: 'grid', label: t('قطع الأرض', 'Plots') },
        { id: 'tasks', icon: 'list', label: t('المهام', 'Tasks'), badge: done.filter((d) => !d).length },
        { id: 'log', icon: 'drop', label: t('السجل', 'Log'), badge: pending },
      ]}>
      {nav.tab === 'plots' && !opened && (
        <>
          <div className="px-plots">
            {plots.map((plot) => (
              <button key={plot.id} type="button" data-dry={thirsty(plot)} onClick={() => nav.open(plot.id)}>
                <b>{plot.crop}</b>
                <small>{t('قطعة', 'Plot')} {plot.id}</small>
                <small>{t(`المساحة بالفدان: ${plot.area}`, `${plot.area} fed.`)}</small>
                <span>{thirsty(plot) ? t('تحتاج إلى ري', 'Needs water') : t('بحالة جيدة', 'Fine')}</span>
              </button>
            ))}
          </div>
          <p className="px-note">{t('اضغط على قطعة لتسجيل ريّة.', 'Tap a plot to log an irrigation.')}</p>
        </>
      )}
      {opened && (
        <>
          <Card tone="solid">
            <Tag>{thirsty(opened) ? t('تحتاج إلى ري', 'Needs water') : t('بحالة جيدة', 'Fine')}</Tag>
            <p className="px-big">{opened.crop}</p>
            <p>{t(`المساحة بالفدان: ${opened.area}`, `${opened.area} ${opened.area === 1 ? 'feddan' : 'feddans'}`)}</p>
          </Card>
          <Row title={t('مدة الري (دقيقة)', 'Minutes')} end={<Stepper label={t('المدة', 'Duration')} value={minutes} min={10} max={90} step={5} onChange={setMinutes} />} />
          <Button onClick={irrigate}>{t('سجّل الريّة', 'Log irrigation')}</Button>
          {watered.some((w) => w.plot === opened.id) && <p className="px-note" role="status">{t('حُفظت على الجهاز', 'Saved on this phone')}</p>}
        </>
      )}
      {nav.tab === 'tasks' && (
        <>
          <Card>
            <p className="px-split"><b>{t('الإنجاز', 'Progress')}</b><span dir="ltr">{done.filter(Boolean).length} / {tasks.length}</span></p>
            <Meter value={done.filter(Boolean).length} max={tasks.length} label={t('المهام المنجزة', 'Tasks done')} />
          </Card>
          {tasks.map((task, i) => (
            <Check key={task} title={task} checked={done[i]} onChange={(on) => setDone(done.map((old, n) => (n === i ? on : old)))} />
          ))}
        </>
      )}
      {nav.tab === 'log' && (
        <>
          <Card tone={pending ? 'warn' : undefined}>
            <p className="px-split">
              <b>{pending ? t(`بانتظار المزامنة: ${pending}`, `${pending} waiting to sync`) : t('كل البيانات متزامنة', 'Everything is synced')}</b>
            </p>
            {pending > 0 && <Button onClick={() => setPending(0)}>{t('زامن الآن', 'Sync now')}</Button>}
          </Card>
          <Head>{t('الأحدث', 'Latest')}</Head>
          {watered.map((entry, i) => (
            <Row key={`${entry.plot}-${watered.length - i}`} lead={<Glyph name="drop" />} title={label(plots.find((p) => p.id === entry.plot))} text={t(`مدة الري: ${entry.minutes} د`, `${entry.minutes} min irrigation`)} />
          ))}
          <Row lead={<Glyph name="box" />} title={t('حصاد القطعة 2', 'Harvest, plot 2')} text={t('أمس · 12 قفصًا', 'Yesterday · 12 crates')} />
          <Row lead={<Glyph name="drop" />} title={t('ري القطعة 4', 'Irrigation, plot 4')} text={t('أمس · 45 دقيقة', 'Yesterday · 45 min')} />
        </>
      )}
    </Phone>
  )
}
