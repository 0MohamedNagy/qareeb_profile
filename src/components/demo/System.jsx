import { DEMO } from '../../content/site'
import { Tabs } from './parts'
import { tone } from './state'

const t = DEMO.system
const LAST = t.stages.length - 1

const move = (orders, index, step) => orders.map((stage, i) => (i === index ? stage + step : stage))

export function SystemWindow({ state: { orders }, update }) {
  return (
    <div className="board">
      {t.stages.map((name, stage) => (
        <div key={name} className="column">
          <span className="chip" style={tone(stage)}>
            {name}
          </span>
          {orders.map((at, i) =>
            at !== stage ? null : (
              <button
                key={i}
                type="button"
                className="ticket"
                // The last stage sends the order back to the first, so the example never runs out.
                onClick={() => update({ orders: move(orders, i, at === LAST ? -LAST : 1) })}
              >
                <span className="visually-hidden">{t.next}: </span>
                <strong>
                  {DEMO.order} {i + 1}
                </strong>
                <small>{DEMO.products[i]}</small>
              </button>
            ),
          )}
          {!orders.includes(stage) && <p className="column__empty">{t.empty}</p>}
        </div>
      ))}
    </div>
  )
}

export function SystemPhone({ state: { tab, orders, supplied }, update }) {
  const arrow = (i, step, label, glyph) => (
    <button
      type="button"
      className="arrow"
      aria-label={`${label}: ${DEMO.order} ${i + 1}`}
      disabled={orders[i] + step < 0 || orders[i] + step > LAST}
      onClick={() => update({ orders: move(orders, i, step) })}
    >
      {glyph}
    </button>
  )

  return (
    <>
      <Tabs label={t.item} items={t.tabs.map((text, i) => [i, text])} value={tab} onChange={(next) => update({ tab: next })} />
      {tab === 0 ? (
        <ul className="list" key="orders">
          {orders.map((stage, i) => (
            <li key={i} className="row row--move">
              {arrow(i, -1, t.previous, '›')}
              <span>
                {DEMO.order} {i + 1}
                <span key={stage} className="chip" style={tone(stage)}>
                  {t.stages[stage]}
                </span>
              </span>
              {arrow(i, 1, t.next, '‹')}
            </li>
          ))}
        </ul>
      ) : (
        <div className="list" key="stock">
          <ul className="list">
            {DEMO.products.map((product, i) => (
              <li key={product} className="row row--stack">
                <span>{product}</span>
                <span className="chip" style={tone([2, 1, 3][i])}>
                  {t.stock[i]}
                </span>
              </li>
            ))}
          </ul>
          <button type="button" className="action" disabled={supplied} onClick={() => update({ supplied: true })}>
            {supplied ? t.supplied : t.supply}
          </button>
        </div>
      )}
    </>
  )
}
