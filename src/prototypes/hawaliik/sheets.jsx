import { useState } from 'react'
import { motion } from 'motion/react'
import { applyFilters, KINDS, MOQS, NO_FILTERS, RATINGS, REASONS, SORTS, SUPPLIERS } from './data.js'
import { useApp } from './app.js'
import { Icon, Sheet, Toggle } from './ui.jsx'

function Chips({ label, options, value, onChange }) {
  return (
    <>
      <p className="hw-h">{label}</p>
      <div className="hw-chips" role="group" aria-label={label}>
        {options.map(([key, text]) => <motion.button key={key} type="button" whileTap={{ scale: 0.92 }} aria-pressed={value === key} onClick={() => onChange(value === key ? null : key)}>{text}</motion.button>)}
      </div>
    </>
  )
}

export function Filter({ onClose }) {
  const { filters, setFilters, view, setView, query, memory } = useApp()
  const [draft, setDraft] = useState(filters)
  const set = (patch) => setDraft((old) => ({ ...old, ...patch }))
  const count = applyFilters(draft, { sub: view.sub, category: view.category, query }).length
  return (
    <Sheet title="Sort & Filter" onClose={onClose}>
      <p className="hw-h">Sort by</p>
      <div role="radiogroup" aria-label="Sort by">
        {SORTS.map((text, i) => <button key={text} type="button" role="radio" aria-checked={draft.sort === i} className="hw-option" onClick={() => set({ sort: i })}>{text}<i>{draft.sort === i && <Icon name="check" size={12} />}</i></button>)}
      </div>
      <Chips label="Category" options={KINDS.map((k) => [k, k])} value={draft.kind} onChange={(kind) => set({ kind })} />
      <p className="hw-h">Price per unit</p>
      <div className="hw-range-input" style={{ '--from': (draft.min - 1) / 9, '--to': (draft.max - 1) / 9 }}>
        <input type="range" min="1" max="10" step="0.5" value={draft.min} aria-label="Lowest price" onChange={(e) => set({ min: Math.min(Number(e.target.value), draft.max - 0.5) })} />
        <input type="range" min="1" max="10" step="0.5" value={draft.max} aria-label="Highest price" onChange={(e) => set({ max: Math.max(Number(e.target.value), draft.min + 0.5) })} />
      </div>
      <p className="hw-range-values"><span>${draft.min}</span><span>${draft.max}</span></p>
      <Chips label="MOQ (Minimum Order Quantity)" options={MOQS.map((m, i) => [i, m[0]])} value={draft.moq} onChange={(moq) => set({ moq })} />
      <Chips label="Rating" options={RATINGS.map((r) => [r, `★ ${r}+`])} value={draft.rating} onChange={(rating) => set({ rating })} />
      {[['custom', 'Customizable only'], ['sample', 'Sample available'], ['egypt', 'Ships to Egypt']].map(([key, text]) => (
        <div className="hw-switch" key={key}><span>{text}</span><Toggle on={draft[key]} label={text} onChange={(v) => set({ [key]: v })} /></div>
      ))}
      <div className="hw-sheet__end">
        <button type="button" className="hw-apply" onClick={() => { setFilters(draft); setView({ tab: 'products' }); memory.current.home = 330; onClose() }}>Show {count} results</button>
        <button type="button" className="hw-line" onClick={() => { setDraft(NO_FILTERS); setFilters(NO_FILTERS) }}>Reset filters</button>
      </div>
    </Sheet>
  )
}

export function Report({ supplier, onClose }) {
  const { say } = useApp()
  const [reason, setReason] = useState(null)
  const [more, setMore] = useState('')
  return (
    <Sheet title="Report Supplier" onClose={onClose}>
      <p className="hw-muted">Your report about {SUPPLIERS[supplier].name} will be reviewed by the hawaliik team. We keep reports confidential and won’t share your identity with the supplier.</p>
      <div role="radiogroup" aria-label="Reason">
        {REASONS.map((text) => <button key={text} type="button" role="radio" aria-checked={reason === text} className="hw-option hw-option--round" onClick={() => setReason(text)}>{text}<i /></button>)}
      </div>
      <p className="hw-h">Tell us more <small>· optional</small></p>
      <textarea className="hw-area" rows="3" value={more} maxLength={200} onChange={(e) => setMore(e.target.value)} aria-label="Tell us more" />
      <div className="hw-sheet__end">
        <button type="button" className="hw-apply" disabled={!reason} onClick={() => { onClose(); say('Report sent. Thank you') }}>Submit Report</button>
        <button type="button" className="hw-line" onClick={onClose}>Cancel</button>
      </div>
    </Sheet>
  )
}

const WAYS = [['link', 'Copy Link', '#5b3deb'], ['chat', 'WhatsApp', '#128c4a'], ['send', 'Telegram', '#1c7fb8'], ['user', 'Facebook', '#1861d6'], ['camera', 'Instagram', '#c4297a']]

export function Share({ supplier, onClose }) {
  const { say } = useApp()
  return (
    <Sheet title={`Share ${SUPPLIERS[supplier].name}`} onClose={onClose}>
      <div className="hw-share">
        {WAYS.map(([icon, text, color], i) => (
          <motion.button key={text} type="button" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.05 }} whileTap={{ scale: 0.9 }} onClick={() => { onClose(); say(text === 'Copy Link' ? 'Link copied' : `Shared to ${text}`) }}>
            <i style={{ background: color }}><Icon name={icon} /></i>{text}
          </motion.button>
        ))}
      </div>
    </Sheet>
  )
}
