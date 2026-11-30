import { useState } from 'react'
import { cms } from '../lib/cms.js'
import { lens } from './model.js'
import { Field } from './fields.jsx'
import { S } from './strings.js'

/** Sign-in only: accounts are created by the owner in Supabase. */
export default function SignIn({ title = S.signIn.title, note }) {
  const [values, setValues] = useState({ email: '', password: '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const form = lens(values, setValues)

  const submit = async (event) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    const result = await cms.signIn(values.email, values.password)
    if (result.status === 'ok') return
    setBusy(false)
    setError(result.status === 'invalid' ? S.status.required : S.status[result.status] ?? S.status.server)
  }

  return (
    <form className="signin" onSubmit={submit} noValidate>
      <h1>{title}</h1>
      {note && <p>{note}</p>}
      <Field label={S.signIn.email} field={form.at('email')} type="email" autoComplete="username" />
      <div className="field">
        <label htmlFor="password">{S.signIn.password}</label>
        <input id="password" type="password" dir="ltr" autoComplete="current-password" value={values.password} onChange={(event) => form.at('password').set(event.target.value)} />
      </div>
      {error && <p className="notice notice--error" role="alert">{error}</p>}
      <button type="submit" className="button button--solid" disabled={busy}>{busy ? S.signIn.busy : S.signIn.submit}</button>
    </form>
  )
}
