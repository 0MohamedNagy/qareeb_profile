// The built-in prototypes, loaded as one separate chunk with their styles.
import { lazy } from 'react'
import { DemoBoundary } from '../components/ErrorBoundary.jsx'
import Clinic from './Clinic.jsx'
import Delivery from './Delivery.jsx'
import Farm from './Farm.jsx'
import Guard from './Guard.jsx'
import Salon from './Salon.jsx'
import Wholesale from './Wholesale.jsx'
import './proto.css'

// Built from a real app's design, with its own libraries, so it is a chunk of its own.
const Hawaliik = lazy(() => import('./hawaliik/index.jsx'))

const apps = { guard: Guard, wholesale: Wholesale, delivery: Delivery, clinic: Clinic, salon: Salon, farm: Farm }

export default function Prototype({ demo, lang, accent, name }) {
  if (demo === 'hawaliik') return <DemoBoundary lang={lang} fallback={<div className="case__wait" />}><Hawaliik lang={lang} /></DemoBoundary>
  const Screens = apps[demo]
  return Screens ? <Screens key={demo} lang={lang} accent={accent} name={name} /> : null
}
