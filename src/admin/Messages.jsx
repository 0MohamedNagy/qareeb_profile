// The messages tab: contact tickets, newest first. Message text is shown as plain React text.
import { useContext, useEffect, useRef, useState } from 'react'
import { cms, TICKETS_LIMIT } from '../lib/cms.js'
import { AdminContext } from './context.js'
import { S } from './strings.js'

const M = S.messages
const when = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { dateStyle: 'medium', timeStyle: 'short' })
const date = (value) => {
  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? '' : when.format(parsed)
}
// The address is encoded, so nothing in it can add recipients or other mail headers.
const mailto = ({ email, ticket }) =>
  `mailto:${encodeURIComponent(email).replace('%40', '@')}?subject=${encodeURIComponent(ticket)}`
const reason = (status) => S.status[status] ?? S.status.server

export default function Messages() {
  const { confirm } = useContext(AdminContext)
  // null until the first answer arrives.
  const [list, setList] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  // The last page was full, so there may be older messages.
  const [more, setMore] = useState(false)
  const [note, setNote] = useState(null)
  const top = useRef(null)

  const receive = (result) => {
    setLoading(false)
    if (result.status === 'ok') {
      setList(result.data)
      setMore(result.data.length >= TICKETS_LIMIT)
      setError('')
    } else {
      setError(result.status)
    }
  }

  useEffect(() => {
    let alive = true
    cms.listTickets().then((result) => alive && receive(result))
    return () => {
      alive = false
    }
  }, [])

  const reload = async () => {
    setLoading(true)
    setNote(null)
    receive(await cms.listTickets())
  }

  async function older() {
    if (busy) return
    setBusy(true)
    setNote(null)
    const result = await cms.listTickets(list.length)
    setBusy(false)
    if (result.status !== 'ok') return setNote({ error: true, text: `${M.loadFailed} ${reason(result.status)}` })
    // A message that arrived meanwhile shifts the pages: skip the ones already shown.
    const seen = new Set(list.map((t) => t.number))
    setList([...list, ...result.data.filter((t) => !seen.has(t.number))])
    setMore(result.data.length >= TICKETS_LIMIT)
  }

  async function change(item, status) {
    if (busy) return
    setBusy(true)
    setNote(null)
    const result = await cms.setTicketStatus(item.number, status)
    setBusy(false)
    if (result.status === 'ok') {
      setList((items) => items.map((t) => (t.number === item.number ? result.data : t)))
      return setNote({ text: `${M.updated} (${item.ticket})` })
    }
    if (result.status === 'not_found') {
      setList((items) => items.filter((t) => t.number !== item.number))
      return setNote({ error: true, text: M.gone })
    }
    setNote({ error: true, text: `${M.failed} ${reason(result.status)}` })
  }

  async function remove(item) {
    if (busy || !(await confirm({ ...S.confirm.deleteTicket, danger: true }))) return
    setBusy(true)
    setNote(null)
    const result = await cms.deleteTicket(item.number)
    setBusy(false)
    if (result.status !== 'ok' && result.status !== 'not_found') {
      return setNote({ error: true, text: `${M.failed} ${reason(result.status)}` })
    }
    setList((items) => items.filter((t) => t.number !== item.number))
    setNote({ text: `${M.deleted} (${item.ticket})` })
    // The focused button is gone with its card.
    top.current?.focus()
  }

  return (
    <>
      <div className="block__head">
        <p className="field__hint" role="status">
          {loading ? S.loading : list && !error ? M.count(list.length, list.filter((t) => t.status === 'new').length) : ''}
        </p>
        <button ref={top} type="button" className="button button--small" aria-disabled={loading || busy} onClick={() => !loading && !busy && reload()}>{M.reload}</button>
      </div>
      {error && (
        <p className="notice notice--error" role="alert">
          {error === 'not_set_up' ? M.notSetUp : `${M.loadFailed} ${reason(error)}`}
        </p>
      )}
      {note && <p className={note.error ? 'notice notice--error' : 'notice'} role={note.error ? 'alert' : 'status'}>{note.text}</p>}
      {list?.length === 0 && !error && <p className="block">{M.none}</p>}
      <ol className="items">
        {list?.map((item) => (
          <li className="ticket-item" key={item.number} data-status={item.status}>
            <header>
              <h2><bdi dir="ltr">{item.ticket}</bdi></h2>
              <span className="badge" data-on={item.status === 'new'}>{M.statuses[item.status] ?? item.status}</span>
              <span className="badge">{M.topics[item.topic] ?? item.topic}</span>
              <time dateTime={item.createdAt}>{date(item.createdAt)}</time>
            </header>
            <dl>
              <dt>{M.from}</dt>
              <dd><bdi>{item.name}</bdi></dd>
              <dt>{M.email}</dt>
              <dd><a href={mailto(item)}><bdi dir="ltr">{item.email}</bdi></a></dd>
            </dl>
            <p className="ticket-item__message" dir="auto">{item.message}</p>
            <div className="item__actions">
              {item.status !== 'closed' && (
                <button type="button" className="button button--small" aria-disabled={busy} onClick={() => change(item, item.status === 'new' ? 'read' : 'new')}>
                  {item.status === 'new' ? M.markRead : M.markNew}
                </button>
              )}
              <button type="button" className="button button--small" aria-disabled={busy} onClick={() => change(item, item.status === 'closed' ? 'read' : 'closed')}>
                {item.status === 'closed' ? M.reopen : M.close}
              </button>
              <button type="button" className="button button--small button--danger" aria-disabled={busy} onClick={() => remove(item)}>{M.delete}</button>
            </div>
          </li>
        ))}
      </ol>
      {more && !error && (
        <button type="button" className="button button--small" aria-disabled={busy} onClick={older}>{M.older}</button>
      )}
    </>
  )
}
