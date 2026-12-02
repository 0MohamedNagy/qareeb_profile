import { useReveal } from '../lib/motion.js'
import { useLines } from '../lib/lines.js'
import Words from './Words.jsx'

/** The small line above a heading: the section's name. */
export function Eyebrow({ children }) {
  if (!children) return null
  return (
    <p className="eyebrow">
      <span>{children}</span>
    </p>
  )
}

export default function SectionHead({ id, label, title, lead }) {
  const ref = useReveal()
  useLines(ref, title)
  return (
    <header className="head rise-head" ref={ref}>
      <Eyebrow>{label}</Eyebrow>
      <h2 id={id}><Words text={title} /></h2>
      {lead && <p className="head__lead">{lead}</p>}
    </header>
  )
}
