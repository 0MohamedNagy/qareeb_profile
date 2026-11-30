import { useState } from 'react'
import { Button, Chips, Phone, Ring, Stepper } from './kit.jsx'
import { useNav } from './useNav.js'
import Glyph from './Glyph.jsx'
import { Crop, FieldMap, SyncArt } from './apps/farmArt.jsx'
import { FIELDS } from './apps/farmFields.js'
import './apps/farm.css'

export default function Farm({ lang, accent, name }) {
  const t = (ar, en) => (lang === 'ar' ? ar : en)
  const nav = useNav('plots')
  const [entries, setEntries] = useState([
    { id: 3, type: 'water', plot: '4', amount: 45, synced: true },
    { id: 2, type: 'harvest', plot: '2', amount: 12, synced: true },
    { id: 1, type: 'water', plot: '2', amount: 30, synced: true },
  ])
  const [action, setAction] = useState('water')
  const [minutes, setMinutes] = useState(30)
  const [yieldCount, setYieldCount] = useState(8)
  const [saved, setSaved] = useState(null)
  const [done, setDone] = useState([false, false, false])
  const [filter, setFilter] = useState('all')
  const [synced, setSynced] = useState(0)
  const plots = [
    { id: '1', crop: t('طماطم', 'Tomatoes'), area: 2, dry: true, soil: 28, last: t('منذ 3 أيام', '3 days ago') },
    { id: '2', crop: t('خيار', 'Cucumbers'), area: 1, dry: false, soil: 66, last: t('أمس', 'Yesterday') },
    { id: '3', crop: t('فلفل', 'Peppers'), area: 3, dry: true, soil: 34, last: t('منذ يومين', '2 days ago') },
    { id: '4', crop: t('برسيم', 'Clover'), area: 4, dry: false, soil: 71, last: t('أمس', 'Yesterday') },
  ]
  const tasks = [
    { title: t('فحص خطوط التنقيط', 'Check the drip lines'), who: t('حسن', 'Hassan'), initial: t('ح', 'H'), time: t('7:00 ص', '7:00 AM'), plot: '1' },
    { title: t('رش القطعة 2', 'Spray plot 2'), who: t('محمود', 'Mahmoud'), initial: t('م', 'M'), time: t('9:30 ص', '9:30 AM'), plot: '2' },
    { title: t('جمع محصول القطعة 4', 'Harvest plot 4'), who: t('سيد', 'Sayed'), initial: t('س', 'S'), time: t('1:00 م', '1:00 PM'), plot: '4' },
  ]
  const fresh = (id) => entries.some((e) => e.type === 'water' && e.plot === id && e.today)
  const thirsty = (plot) => plot.dry && !fresh(plot.id)
  const soil = (plot) => (fresh(plot.id) ? 84 : plot.soil)
  const pending = entries.filter((e) => !e.synced).length
  const dry = plots.filter(thirsty)
  const finished = done.filter(Boolean).length
  const opened = plots.find((plot) => plot.id === nav.detail)
  const plotName = (id) => `${t('القطعة', 'Plot')} ${id}`
  const cropOf = (id) => plots.find((p) => p.id === id).crop
  const titles = { plots: t('قطع الأرض', 'Plots'), tasks: t('مهام اليوم', 'Today’s tasks'), log: t('سجل الري والحصاد', 'Irrigation and harvest') }
  const farm = t('مزرعة الندى', 'Al Nada Farm')
  // Arabic counts 3 to 10 take the plural, 11 and up the singular.
  const count = (n, [one, two, few, many]) => (n === 1 ? one : n === 2 ? two : `${n} ${n <= 10 ? few : many}`)
  const area = (n) => (lang === 'ar' ? count(n, ['فدان واحد', 'فدانان', 'أفدنة', 'فدانًا']) : `${n} ${n === 1 ? 'feddan' : 'feddans'}`)
  const amount = (e) => {
    if (e.type === 'water') return lang === 'ar' ? count(e.amount, ['دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة']) : `${e.amount} min`
    if (e.plot === '4') return lang === 'ar' ? count(e.amount, ['حزمة واحدة', 'حزمتان', 'حزم', 'حزمة']) : `${e.amount} ${e.amount === 1 ? 'bundle' : 'bundles'}`
    return lang === 'ar' ? count(e.amount, ['قفص واحد', 'قفصان', 'أقفاص', 'قفصًا']) : `${e.amount} ${e.amount === 1 ? 'crate' : 'crates'}`
  }

  const move = (tab) => { setSaved(null); setSynced(0); nav.go(tab) }
  const open = (id) => { setSaved(null); setAction('water'); nav.open(id) }
  const log = () => {
    const entry = { id: entries.length + 1, type: action, plot: opened.id, amount: action === 'water' ? minutes : yieldCount, synced: false, today: true }
    setEntries((old) => [entry, ...old])
    setSaved(entry)
  }
  const sync = () => {
    setSynced(pending)
    setEntries((old) => old.map((e) => ({ ...e, synced: true })))
  }
  const shown = entries.filter((e) => filter === 'all' || e.type === filter)

  return (
    <Phone lang={lang} accent={accent} name={name} nav={{ ...nav, go: move }} title={opened ? `${plotName(opened.id)} · ${opened.crop}` : titles[nav.tab]}
      subtitle={farm}
      header={nav.tab === 'plots' && (
        <div className="fm-top">
          <div>
            <p className="fm-top__hello">{t('صباح الخير، يوسف', 'Good morning, Youssef')}</p>
            <p className="fm-top__farm">{farm}</p>
          </div>
          <button type="button" className="fm-top__sync" data-waiting={pending > 0} onClick={() => move('log')}>
            <i aria-hidden="true" />{pending ? t(`بالانتظار: ${pending}`, `${pending} to sync`) : t('متزامن', 'Synced')}
          </button>
        </div>
      )}
      tabs={[
        { id: 'plots', icon: 'grid', label: t('قطع الأرض', 'Plots') },
        { id: 'tasks', icon: 'list', label: t('المهام', 'Tasks'), badge: tasks.length - finished },
        { id: 'log', icon: 'drop', label: t('السجل', 'Log'), badge: pending },
      ]}>
      {nav.tab === 'plots' && !opened && (
        <>
          <div className="fm-map">
            <div className="fm-map__land" dir="ltr">
              <FieldMap dry={dry.map((p) => p.id)} />
              {plots.map((plot) => {
                const f = FIELDS[plot.id]
                return (
                  <button key={plot.id} type="button" data-dry={thirsty(plot)} onClick={() => open(plot.id)}
                    style={{ left: `${(f.x / 244) * 100}%`, top: `${(f.y / 150) * 100}%`, width: `${(f.w / 244) * 100}%`, height: `${(f.h / 150) * 100}%` }}
                    aria-label={`${plotName(plot.id)}، ${plot.crop}: ${thirsty(plot) ? t('تحتاج إلى ري', 'needs water') : t('بحالة جيدة', 'fine')}`}>
                    <span dir={lang === 'ar' ? 'rtl' : 'ltr'}>{thirsty(plot) && <Glyph name="drop" />}{plot.id} · {plot.crop}</span>
                  </button>
                )
              })}
            </div>
            <p role="status" data-dry={dry.length > 0}>
              {dry.length === 0 ? t('كل القطع بحالة جيدة', 'Every plot is doing fine')
                : dry.length === 1 ? t('قطعة واحدة تحتاج إلى ري', 'One plot needs water')
                  : t('قطعتان تحتاجان إلى ري', 'Two plots need water')}
            </p>
          </div>
          {[...plots].sort((a, b) => thirsty(b) - thirsty(a)).map((plot) => (
            <button key={plot.id} type="button" className="fm-plot" onClick={() => open(plot.id)}>
              <span className={`fm-plot__art fm-tone--${plot.id}`}><Crop id={plot.id} /></span>
              <span className="fm-plot__text">
                <b>{plot.crop}</b>
                <small>{plotName(plot.id)} · {area(plot.area)}</small>
              </span>
              <span className="fm-plot__state" data-dry={thirsty(plot)}>
                <b>{thirsty(plot) ? t('تحتاج إلى ري', 'Needs water') : t('بحالة جيدة', 'Fine')}</b>
                <span className="fm-bar" aria-hidden="true"><i style={{ width: `${soil(plot)}%` }} /></span>
              </span>
            </button>
          ))}
        </>
      )}
      {opened && (
        <>
          <div className="fm-hero">
            <span className={`fm-hero__art fm-tone--${opened.id}`}><Crop id={opened.id} /></span>
            <div>
              <p className="fm-hero__crop">{opened.crop}</p>
              <p>{area(opened.area)}</p>
              <p>{t('آخر ريّة:', 'Last irrigation:')} {fresh(opened.id) ? t('اليوم', 'Today') : opened.last}</p>
            </div>
            <div className="fm-hero__soil" data-dry={thirsty(opened)}>
              <p><span>{t('رطوبة التربة', 'Soil moisture')}</span><b><bdi dir="ltr">{soil(opened)}%</bdi></b></p>
              <span className="fm-bar" role="progressbar" aria-label={t('رطوبة التربة', 'Soil moisture')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={soil(opened)}><i style={{ width: `${soil(opened)}%` }} /></span>
              <small>{thirsty(opened) ? t('تحتاج إلى ري', 'Needs water') : t('بحالة جيدة', 'Fine')}</small>
            </div>
          </div>
          <div className="fm-switch" role="group" aria-label={t('نوع التسجيل', 'Entry type')}>
            {[['water', 'drop', t('ريّة', 'Irrigation')], ['harvest', 'box', t('حصاد', 'Harvest')]].map(([id, icon, label]) => (
              <button key={id} type="button" aria-pressed={action === id} onClick={() => { setAction(id); setSaved(null) }}><Glyph name={icon} />{label}</button>
            ))}
          </div>
          <div className="fm-amount">
            <p>
              <b>{action === 'water' ? t('مدة الري', 'Duration') : t('كمية الحصاد', 'Harvest amount')}</b>
              <small>{action === 'water' ? t('بالدقائق', 'In minutes') : opened.id === '4' ? t('بالحزمة', 'In bundles') : t('بالقفص', 'In crates')}</small>
            </p>
            {action === 'water'
              ? <Stepper label={t('المدة', 'Duration')} value={minutes} min={10} max={90} step={5} onChange={(v) => { setMinutes(v); setSaved(null) }} />
              : <Stepper label={t('الكمية', 'Amount')} value={yieldCount} min={1} max={60} onChange={(v) => { setYieldCount(v); setSaved(null) }} />}
          </div>
          <Button onClick={log}>{action === 'water' ? t('سجّل الريّة', 'Log irrigation') : t('سجّل الحصاد', 'Log harvest')}</Button>
          <div role="status">
            {saved && (
              <button type="button" className="fm-saved" key={saved.id} onClick={() => move('log')}>
                <span aria-hidden="true"><Glyph name="check" /></span>
                <span><b>{t('حُفظ على الجهاز', 'Saved on this phone')} · {amount(saved)}</b><small>{t('اعرضه في السجل', 'View it in the log')}</small></span>
              </button>
            )}
          </div>
        </>
      )}
      {nav.tab === 'tasks' && (
        <>
          <div className="fm-progress">
            <Ring value={finished} max={tasks.length} size={68} label={t('المهام المنجزة', 'Tasks done')}><bdi dir="ltr">{finished}/{tasks.length}</bdi></Ring>
            <p role="status">
              <b>{finished === tasks.length ? t('أُنجزت مهام اليوم', 'Today’s work is done') : t(`أُنجز ${finished} من ${tasks.length}`, `${finished} of ${tasks.length} done`)}</b>
              <small>{t('الاثنين 30 نوفمبر', 'Monday, 30 November')}</small>
            </p>
          </div>
          {tasks.map((task, i) => (
            <button key={task.title} type="button" className="fm-task" aria-pressed={done[i]} onClick={() => setDone(done.map((was, n) => (n === i ? !was : was)))}>
              <span className={`fm-task__art fm-tone--${task.plot}`}><Crop id={task.plot} /></span>
              <span className="fm-task__text">
                <b>{task.title}</b>
                <small><bdi>{task.time}</bdi> · {cropOf(task.plot)}</small>
                <span className="fm-task__who"><i aria-hidden="true">{task.initial}</i>{task.who}</span>
              </span>
              <span className="fm-tick" aria-hidden="true"><Glyph name="check" /></span>
            </button>
          ))}
          <p className="fm-note">{t('اضغط على المهمة عند إنجازها.', 'Tap a task when it is done.')}</p>
        </>
      )}
      {nav.tab === 'log' && !opened && (
        <>
          <div className="fm-sync" data-waiting={pending > 0}>
            <SyncArt waiting={pending > 0} key={pending} />
            <p role="status">
              <b>{pending ? t(`بانتظار المزامنة: ${pending}`, `${pending} waiting to sync`) : synced ? t(`تمت مزامنة السجلات: ${synced}`, `${synced} ${synced === 1 ? 'entry' : 'entries'} synced`) : t('كل السجلات متزامنة', 'Everything is synced')}</b>
              <small>{pending ? t('محفوظة على الجهاز، أرسلها عند توفّر الإنترنت.', 'Kept on this phone until you are online.') : t('يمكنك التسجيل حتى دون إنترنت.', 'You can keep logging without internet.')}</small>
            </p>
            {pending > 0 && <button type="button" onClick={sync}>{t('زامن الآن', 'Sync now')}</button>}
          </div>
          <Chips label={t('تصفية السجل', 'Filter the log')} value={filter} onChange={setFilter}
            options={[['all', t('الكل', 'All')], ['water', t('الري', 'Irrigation')], ['harvest', t('الحصاد', 'Harvest')]]} />
          {[[true, t('اليوم', 'Today')], [false, t('أمس', 'Yesterday')]].map(([today, heading]) => {
            const group = shown.filter((e) => Boolean(e.today) === today)
            return group.length > 0 && (
              <section className="fm-group" key={heading}>
                <p className="px-head">{heading}</p>
                <ul>
                  {group.map((e) => (
                    <li key={e.id}>
                      <span className={`fm-group__icon fm-group__icon--${e.type}`}><Glyph name={e.type === 'water' ? 'drop' : 'box'} /></span>
                      <span>
                        <b>{e.type === 'water' ? t(`ري ${cropOf(e.plot)}`, `${cropOf(e.plot)} irrigation`) : t(`حصاد ${cropOf(e.plot)}`, `${cropOf(e.plot)} harvest`)}</b>
                        <small>{plotName(e.plot)} · {amount(e)}</small>
                      </span>
                      <em data-synced={e.synced}>{e.synced ? t('متزامن', 'Synced') : t('على الجهاز', 'On phone')}</em>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
        </>
      )}
    </Phone>
  )
}
