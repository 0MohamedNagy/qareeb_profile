import { useReveal } from '../lib/motion.js'

export default function SectionHead({ id, label, title, lead }) {
  const ref = useReveal()
  return (
    <header className="head reveal" ref={ref}>
      {label && <p className="label">{label}</p>}
      <h2 id={id}>{title}</h2>
      {lead && <p className="head__lead">{lead}</p>}
    </header>
  )
}
