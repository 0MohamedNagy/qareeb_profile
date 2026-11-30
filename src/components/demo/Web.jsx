import { useId } from 'react'
import { DEMO } from '../../content/site'
import { Tabs } from './parts'

const t = DEMO.web

/** The same example site at two widths: what is chosen on one screen shows on the other. */
export default function Site({ state, update }) {
  const { page, open, name, message, notice } = state
  const id = useId()
  const send = (event) => {
    event.preventDefault()
    update({ notice: name.trim() && message.trim() ? t.sent : t.missing })
  }

  return (
    <>
      <Tabs
        label={t.nav}
        items={t.pages.map((text, i) => [i, text])}
        value={page}
        onChange={(next) => update({ page: next, notice: '' })}
      />
      {page === 0 && (
        <div className="site-hero" key="home">
          <small>{t.brand}</small>
          <p className="screen__title">{t.title}</p>
          <p>{t.text}</p>
          <button type="button" className="action" onClick={() => update({ page: 1 })}>
            {t.action}
          </button>
        </div>
      )}
      {page === 1 && (
        <ul className="tiles" key="products">
          {DEMO.products.map((product, i) => (
            <li key={product}>
              <button
                type="button"
                className="tile"
                aria-expanded={open === i}
                onClick={() => update({ open: open === i ? -1 : i })}
              >
                <strong>{product}</strong>
                <span>{open === i ? t.less : t.more}</span>
                {open === i && <span>{t.description}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
      {page === 2 && (
        <form className="list" key="contact" onSubmit={send} noValidate>
          <p className="screen__title">{t.contact}</p>
          <label className="visually-hidden" htmlFor={`${id}-name`}>
            {t.name}
          </label>
          <input
            id={`${id}-name`}
            className="input"
            placeholder={t.name}
            value={name}
            autoComplete="off"
            onChange={(e) => update({ name: e.target.value, notice: '' })}
          />
          <label className="visually-hidden" htmlFor={`${id}-message`}>
            {t.message}
          </label>
          <input
            id={`${id}-message`}
            className="input"
            placeholder={t.message}
            value={message}
            autoComplete="off"
            onChange={(e) => update({ message: e.target.value, notice: '' })}
          />
          <button type="submit" className="action">
            {t.send}
          </button>
          <p role="status">{notice}</p>
        </form>
      )}
    </>
  )
}
