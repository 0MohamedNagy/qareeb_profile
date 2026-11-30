import { useReveal } from '../lib/motion.js'

export default function SectionHead({ id, label, title }) {
  const ref = useReveal()
  return (
    <header className="head reveal" ref={ref}>
      <p className="label">{label}</p>
      <h2 id={id}>{title}</h2>
    </header>
  )
}
