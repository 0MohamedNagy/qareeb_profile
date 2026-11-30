import { useContext, useId, useRef, useState } from 'react'
import Icon from '../components/Icon.jsx'
import { MAX_MEDIA_BYTES, MEDIA_TYPES } from '../lib/cms.js'
import { imageUrl } from '../lib/url.js'
import { AdminContext } from './context.js'
import { badEmail, badUrl } from './model.js'
import { S } from './strings.js'

export function Field({ label, field, type = 'text', multiline, dir = 'auto', lang, hint, error, autoComplete }) {
  const id = useId()
  const value = field.value ?? ''
  const problem = error
    ?? (type === 'url' && badUrl(value) ? S.errors.url : null)
    ?? (type === 'email' && badEmail(value) ? S.errors.email : null)
  const props = {
    id,
    value,
    dir: type === 'text' ? dir : 'ltr',
    lang,
    autoComplete,
    onChange: (event) => field.set(event.target.value),
    'aria-invalid': problem ? true : undefined,
    'aria-describedby': problem || hint ? `${id}-note` : undefined,
  }
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {multiline ? <textarea rows={3} {...props} /> : <input type={type} {...props} />}
      {(problem || hint) && (
        <p id={`${id}-note`} className={problem ? 'field__error' : 'field__hint'}>{problem || hint}</p>
      )}
    </div>
  )
}

/** The Arabic and English versions of one text, side by side. */
export function Both({ label, ar, en, multiline }) {
  return (
    <div className="both">
      <Field label={`${label} (${S.ar})`} field={ar} multiline={multiline} dir="rtl" lang="ar" />
      <Field label={`${label} (${S.en})`} field={en} multiline={multiline} dir="ltr" lang="en" />
    </div>
  )
}

/** Both() for content shaped { ar: { name }, en: { name } }. */
export function Texts({ root, items }) {
  return items.map(([name, label, multiline]) => (
    <Both key={name} label={label} multiline={multiline} ar={root.at('ar').at(name)} en={root.at('en').at(name)} />
  ))
}

export function Checkbox({ label, field, hint }) {
  return (
    <div className="field">
      <label className="check">
        <input type="checkbox" checked={Boolean(field.value)} onChange={(event) => field.set(event.target.checked)} />
        <span>{label}</span>
      </label>
      {hint && <p className="field__hint">{hint}</p>}
    </div>
  )
}

export function Select({ label, field, options, hint }) {
  const id = useId()
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={field.value ?? ''} onChange={(event) => field.set(event.target.value)} aria-describedby={hint ? `${id}-note` : undefined}>
        {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
      </select>
      {hint && <p id={`${id}-note`} className="field__hint">{hint}</p>}
    </div>
  )
}

function fileProblem(file) {
  if (!MEDIA_TYPES.includes(file.type)) return S.upload.type
  if (file.size === 0) return S.upload.required
  if (file.size > MAX_MEDIA_BYTES) return S.upload.size
  return null
}

/** Uploads at once and stores the public address in the field; saving publishes it. */
export function ImageField({ label, fields, hint, wide }) {
  const { upload } = useContext(AdminContext)
  const [state, setState] = useState({})
  const input = useRef(null)
  const id = useId()
  // The same picture may live in several places (one per language).
  const targets = [fields].flat()
  const url = imageUrl(targets.find((field) => field.value)?.value)

  const choose = async (event) => {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file) return
    const problem = fileProblem(file)
    if (problem) return setState({ error: problem })
    setState({ busy: true })
    const result = await upload(file)
    if (result.status === 'ok') {
      targets.forEach((field) => field.set(result.data.url))
      return setState({ done: true })
    }
    const code = result.errors?.file
    setState({ error: (code ? S.upload[code] : S.status[result.status]) ?? S.status.server })
  }

  const remove = () => {
    targets.forEach((field) => field.set(''))
    setState({})
  }

  return (
    <div className="field image" role="group" aria-labelledby={id}>
      <span className="field__label" id={id}>{label}</span>
      <div className="image__row">
        <span className={wide ? 'image__preview image__preview--wide' : 'image__preview'}>
          {url ? <img src={url} alt={label} /> : <span>{S.upload.empty}</span>}
        </span>
        <span className="image__actions">
          <input ref={input} type="file" accept={MEDIA_TYPES.join(',')} onChange={choose} hidden />
          <button type="button" className="button button--small" disabled={state.busy} onClick={() => input.current.click()}>
            {url ? S.upload.replace : S.upload.pick}
          </button>
          {url && (
            <button type="button" className="button button--small button--danger" disabled={state.busy} onClick={remove}>
              {S.upload.remove}
            </button>
          )}
        </span>
      </div>
      <p className={state.error ? 'field__error' : 'field__hint'} aria-live="polite">
        {state.busy ? S.upload.busy : state.error || (state.done ? S.upload.done : hint || S.upload.hint)}
      </p>
    </div>
  )
}

/**
 * A list with add, remove and reorder. `lists` holds one lens, or two (Arabic and English) that
 * move together; `children` receives the item lenses of a row.
 */
export function List({ title, noun, lists, blank, children, level = 3 }) {
  const { uploading, confirm } = useContext(AdminContext)
  const ref = useRef(null)
  const count = Math.max(0, ...lists.map((list) => list.value?.length ?? 0))
  const Heading = `h${level}`

  const change = (fn) =>
    lists.forEach((list) =>
      list.set((items) => {
        const copy = [...(items ?? [])]
        while (copy.length < count) copy.push(structuredClone(blank))
        fn(copy)
        return copy
      }),
    )

  // Keep keyboard focus on the row that moved.
  const focus = (selector) =>
    requestAnimationFrame(() => ref.current?.querySelector(selector)?.focus())

  const move = (from, to, direction) => {
    change((items) => items.splice(to, 0, ...items.splice(from, 1)))
    const other = direction === 'up' ? 'down' : 'up'
    const atEnd = direction === 'up' ? to === 0 : to === count - 1
    focus(`:scope > ol > li:nth-child(${to + 1}) > .entry__head [data-act="${atEnd ? other : direction}"]`)
  }

  const remove = async (index) => {
    const filled = lists.some((list) => JSON.stringify(list.value?.[index] ?? blank) !== JSON.stringify(blank))
    if (filled && !(await confirm(S.confirm.removeItem))) return
    change((items) => items.splice(index, 1))
    focus(':scope > .list__add')
  }

  const add = () => {
    change((items) => items.push(structuredClone(blank)))
    focus(`:scope > ol > li:nth-child(${count + 1}) :is(input, textarea)`)
  }

  return (
    <div className="list" ref={ref}>
      <Heading>{title}</Heading>
      <ol>
        {Array.from({ length: count }, (_, index) => {
          const name = `${noun} ${index + 1}`
          return (
            <li className="entry" key={index}>
              <div className="entry__head">
                <span>{name}</span>
                <button type="button" className="tool" data-act="up" disabled={index === 0 || uploading > 0} aria-label={`${S.list.up}: ${name}`} onClick={() => move(index, index - 1, 'up')}>
                  <Icon name="up" />
                </button>
                <button type="button" className="tool" data-act="down" disabled={index === count - 1 || uploading > 0} aria-label={`${S.list.down}: ${name}`} onClick={() => move(index, index + 1, 'down')}>
                  <Icon name="down" />
                </button>
                <button type="button" className="tool tool--danger" disabled={uploading > 0} aria-label={`${S.list.remove}: ${name}`} onClick={() => remove(index)}>
                  <Icon name="close" />
                </button>
              </div>
              {children(lists.map((list) => list.at(index, blank)))}
            </li>
          )
        })}
      </ol>
      <button type="button" className="button button--small list__add" disabled={uploading > 0} onClick={add}>
        + {noun}
      </button>
    </div>
  )
}
