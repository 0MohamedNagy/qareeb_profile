import { DEMO } from '../../content/site'
import { tone } from './state'

export function Tabs({ label, items, value, onChange }) {
  return (
    <div className="tabs" role="group" aria-label={label}>
      {items.map(([key, text]) => (
        <button key={key} type="button" className="tab" aria-pressed={key === value} onClick={() => onChange(key)}>
          {text}
        </button>
      ))}
    </div>
  )
}

/** Orders with their status; pressing one moves it to the next status. */
export function Requests({ requests, onAdvance, clients }) {
  return (
    <ul className="list">
      {requests.map(({ id, status }) => (
        <li key={id}>
          <button type="button" className="row" onClick={() => onAdvance(id)}>
            <span>
              <span className="visually-hidden">{DEMO.dashboard.change} </span>
              {DEMO.order} {id}
              {clients && <small>{clients[(id - 1) % clients.length]}</small>}
            </span>
            <span key={status} className="chip" style={tone(status)}>
              {DEMO.status[status]}
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}
