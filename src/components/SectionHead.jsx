import { useReveal } from '../lib/motion.js'

/** The mono line above a heading: section number and name. */
export function Eyebrow({ number, children }) {
  if (!number && !children) return null
  return (
    <p className="eyebrow">
      {number && <bdi dir="ltr" aria-hidden="true">{number}</bdi>}
      <span>{children}</span>
    </p>
  )
}

export default function SectionHead({ id, number, label, title, lead }) {
  const ref = useReveal()
  return (
    <header className="head reveal" ref={ref}>
      <Eyebrow number={number}>{label}</Eyebrow>
      <h2 id={id}>{title}</h2>
      {lead && <p className="head__lead">{lead}</p>}
    </header>
  )
}
