// The built-in prototypes, loaded as one separate chunk with their styles.
import Clinic from './Clinic.jsx'
import Delivery from './Delivery.jsx'
import Farm from './Farm.jsx'
import Guard from './Guard.jsx'
import Salon from './Salon.jsx'
import Wholesale from './Wholesale.jsx'
import './proto.css'

const apps = { guard: Guard, wholesale: Wholesale, delivery: Delivery, clinic: Clinic, salon: Salon, farm: Farm }

export default function Prototype({ demo, lang, accent, name }) {
  const Screens = apps[demo]
  return Screens ? <Screens key={demo} lang={lang} accent={accent} name={name} /> : null
}
