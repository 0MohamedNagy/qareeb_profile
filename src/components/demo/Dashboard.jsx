import { DEMO } from '../../content/site'
import { Requests, Tabs } from './parts'
import { advance, tone } from './state'

const t = DEMO.dashboard
const count = (requests, status) => requests.filter((r) => r.status === status).length

export function DashboardWindow({ state, update }) {
  const { tab, filter, requests } = state
  const shown = requests.filter((r) => filter < 0 || r.status === filter)

  return (
    <>
      <Tabs label={t.nav} items={t.tabs.map((text, i) => [i, text])} value={tab} onChange={(next) => update({ tab: next })} />
      {tab === 0 ? (
        <div className="list" key="table">
          <Tabs
            label={t.filter}
            items={[[-1, t.all], ...DEMO.status.map((text, i) => [i, text])]}
            value={filter}
            onChange={(next) => update({ filter: next })}
          />
          {shown.length ? (
            <Requests
              requests={shown}
              clients={t.clients}
              onAdvance={(id) => update({ requests: advance(requests, id) })}
            />
          ) : (
            <p role="status">{t.empty}</p>
          )}
        </div>
      ) : (
        <div className="list" key="chart">
          <p className="screen__title">{t.chart}</p>
          <ul className="bars">
            {DEMO.status.map((name, i) => (
              <li key={name} className="bar" style={{ ...tone(i), '--value': count(requests, i) / requests.length }}>
                <i aria-hidden="true" />
                <span>
                  {name}: {count(requests, i)}
                </span>
              </li>
            ))}
          </ul>
          <p>{t.chartNote}</p>
        </div>
      )}
    </>
  )
}

export function DashboardPhone({ state, update }) {
  const { filter, requests } = state
  return (
    <>
      <p className="screen__title">{t.chart}</p>
      {DEMO.status.map((name, i) => (
        <button
          key={name}
          type="button"
          className="row stat"
          style={tone(i)}
          aria-pressed={filter === i}
          onClick={() => update({ filter: filter === i ? -1 : i, tab: 0 })}
        >
          <span>{name}</span>
          <strong>{count(requests, i)}</strong>
        </button>
      ))}
    </>
  )
}
