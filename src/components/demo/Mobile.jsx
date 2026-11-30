import { DEMO } from '../../content/site'
import { Requests, Tabs } from './parts'
import { advance, tone } from './state'

const t = DEMO.mobile
const MAX = 4

function Choice({ selected, onClick, children }) {
  return (
    <button type="button" className="row" aria-pressed={selected} onClick={onClick}>
      {children}
      <span className="radio" aria-hidden="true" />
    </button>
  )
}

function Order({ state, update }) {
  const { step, product, option, delivery, requests } = state
  const send = () => {
    const id = Math.max(0, ...requests.map((r) => r.id)) + 1
    update({ step: 3, requests: [{ id, status: 0 }, ...requests].slice(0, MAX) })
  }

  if (step === 0)
    return (
      <div className="list" key="home">
        <p className="screen__title">{t.hello}</p>
        <p>{t.products}</p>
        {DEMO.products.map((name, i) => (
          <button key={name} type="button" className="row row--product" onClick={() => update({ step: 1, product: i })}>
            <span className="thumb" aria-hidden="true" />
            {name}
            <span aria-hidden="true">‹</span>
          </button>
        ))}
      </div>
    )

  if (step === 1)
    return (
      <div className="list" key="details">
        <p className="screen__title">{t.details}</p>
        <div className="banner">
          <strong>{DEMO.products[product]}</strong>
          <p>{t.description}</p>
        </div>
        <div className="list" role="group" aria-label={t.type}>
          {t.options.map((label, i) => (
            <Choice key={label} selected={i === option} onClick={() => update({ option: i })}>
              {label}
            </Choice>
          ))}
        </div>
        <div className="actions">
          <button type="button" className="action" onClick={() => update({ step: 2 })}>
            {t.next}
          </button>
          <button type="button" className="action action--quiet" onClick={() => update({ step: 0 })}>
            {DEMO.back}
          </button>
        </div>
      </div>
    )

  if (step === 2)
    return (
      <div className="list" key="review">
        <p className="screen__title">{t.review}</p>
        <p className="banner">
          {DEMO.products[product]} · {t.options[option]}
        </p>
        <div className="list" role="group" aria-label={t.receive}>
          {t.delivery.map((label, i) => (
            <Choice key={label} selected={i === delivery} onClick={() => update({ delivery: i })}>
              {label}
            </Choice>
          ))}
        </div>
        <div className="actions">
          <button type="button" className="action" onClick={send}>
            {t.send}
          </button>
          <button type="button" className="action action--quiet" onClick={() => update({ step: 1 })}>
            {DEMO.back}
          </button>
        </div>
      </div>
    )

  return (
    <div className="done" key="done" role="status">
      <span className="done__mark" aria-hidden="true">
        ✓
      </span>
      <p className="screen__title">{t.done}</p>
      <p>{t.doneText}</p>
      <button type="button" className="action" onClick={() => update({ step: 0, tab: 1 })}>
        {t.show}
      </button>
    </div>
  )
}

export function MobilePhone({ state, update }) {
  const { tab, requests } = state
  return (
    <>
      {tab === 0 ? (
        <Order state={state} update={update} />
      ) : (
        <Requests requests={requests} onAdvance={(id) => update({ requests: advance(requests, id) })} />
      )}
      <div className="push">
        <Tabs
          label={DEMO.title}
          items={t.nav.map((text, i) => [i, text])}
          value={tab}
          onChange={(next) => update({ tab: next, step: 0 })}
        />
      </div>
    </>
  )
}

export function MobileWindow({ state, update }) {
  const { requests } = state
  return (
    <>
      <p className="screen__title">{t.orders}</p>
      <ul className="summary">
        {DEMO.status.map((name, i) => (
          <li key={name} style={tone(i)}>
            <strong>{requests.filter((r) => r.status === i).length}</strong>
            {name}
          </li>
        ))}
      </ul>
      {requests.length ? (
        <Requests requests={requests} onAdvance={(id) => update({ requests: advance(requests, id) })} />
      ) : (
        <p>{t.empty}</p>
      )}
    </>
  )
}
