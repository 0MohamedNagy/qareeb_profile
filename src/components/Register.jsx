import { useEffect, useRef, useState } from 'react'
import { CATEGORIES } from '../data/categories'
import { isConfigured, submitRegistration, validate } from '../lib/registrations'
import Field from './Field'
import Privacy from './Privacy'
import ResultPanel from './ResultPanel'

const FIELDS = ['name', 'phone', 'category', 'area', 'details', 'consent']
const EMPTY = {
  name: '',
  phone: '',
  category: '',
  area: '',
  details: '',
  consent: false,
  website: '', // honeypot
}
const SENDING_TEXT = 'بنبعت بياناتك…'

function RegisterForm({ onUnavailable }) {
  const [values, setValues] = useState(EMPTY)
  // idle | sending | success | duplicate | network | server
  const [status, setStatus] = useState('idle')
  const [attempted, setAttempted] = useState(false)
  const [serverErrors, setServerErrors] = useState({})
  const [focusRequest, setFocusRequest] = useState(null)
  const lock = useRef(false)

  // Focus after the render that shows (or re-enables) the target.
  useEffect(() => {
    if (focusRequest) document.getElementById(focusRequest.id)?.focus()
  }, [focusRequest])

  const focus = (id) => setFocusRequest({ id })

  const errors = { ...serverErrors, ...(attempted ? validate(values) : {}) }
  const hasErrors = Object.keys(errors).length > 0
  const sending = status === 'sending'
  const canRetry = status === 'network' || status === 'server'

  const focusFirstError = (found) => {
    focus(`field-${FIELDS.find((field) => found[field])}`)
  }

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
    // A server rejection stays until its field (or the category that decides it) changes.
    setServerErrors((current) => {
      const next = { ...current }
      delete next[name]
      if (name === 'category') delete next.details
      return next
    })
    if (name === 'phone' && status === 'duplicate') setStatus('idle')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (lock.current) return

    setAttempted(true)
    setServerErrors({})
    const found = validate(values)
    if (Object.keys(found).length) {
      setStatus('idle')
      focusFirstError(found)
      return
    }

    lock.current = true
    setStatus('sending')
    focus('submit')
    const result = await submitRegistration(values)
    lock.current = false

    if (result.status === 'not_configured') {
      onUnavailable()
    } else if (result.status === 'invalid') {
      setStatus('idle')
      setServerErrors(result.errors)
      focusFirstError(result.errors)
    } else {
      setStatus(result.status)
      focus('result-title')
    }
  }

  const reset = () => {
    setValues(EMPTY)
    setStatus('idle')
    setAttempted(false)
    setServerErrors({})
    focus('field-name')
  }

  if (status === 'success') {
    return (
      <>
        <ResultPanel status="success" onReset={reset} />
        <Privacy />
      </>
    )
  }

  const input = (name) => ({ value: values[name], onChange: handleChange })
  const isOther = values.category === 'other'

  return (
    <>
      <p>املا البيانات دي. التسجيل مش معناه إن حسابك اتفعّل.</p>
      <p className="muted small">كل الخانات مطلوبة ما عدا المكتوب جنبها «اختياري».</p>

      <form className="form" noValidate onSubmit={handleSubmit}>
        <fieldset disabled={sending} aria-labelledby="register-title">
          <Field name="name" label="اسمك أو اسم النشاط" error={errors.name}>
            {(control) => (
              <input
                {...control}
                {...input('name')}
                type="text"
                autoComplete="name"
                placeholder="مثال: ورشة الأمانة"
                required
              />
            )}
          </Field>

          <Field name="phone" label="رقم الموبايل" help="يفضّل رقم عليه واتساب" error={errors.phone}>
            {(control) => (
              <input
                {...control}
                {...input('phone')}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                dir="ltr"
                placeholder="01xxxxxxxxx"
                required
              />
            )}
          </Field>

          <Field name="category" label="المجال" error={errors.category}>
            {(control) => (
              <select {...control} {...input('category')} required>
                <option value="">اختار المجال</option>
                {CATEGORIES.map(({ key, label }) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            )}
          </Field>

          <Field name="area" label="المحافظة والمدينة أو القرية" error={errors.area}>
            {(control) => (
              <input
                {...control}
                {...input('area')}
                type="text"
                autoComplete="off"
                placeholder="مثال: المحافظة - المركز - القرية"
                required
              />
            )}
          </Field>

          <Field
            name="details"
            label={isOther ? 'بتقدّم إيه؟' : 'بتقدّم إيه؟ (اختياري)'}
            error={errors.details}
          >
            {(control) => (
              <textarea
                {...control}
                {...input('details')}
                rows={3}
                placeholder="اكتب باختصار"
                required={isOther}
              />
            )}
          </Field>

          <div className="field">
            <label className="consent">
              <input
                id="field-consent"
                name="consent"
                type="checkbox"
                checked={values.consent}
                onChange={handleChange}
                aria-invalid={errors.consent ? true : undefined}
                aria-describedby={errors.consent ? 'field-consent-error' : undefined}
                required
              />
              <span>موافق إن قريب يحفظ بياناتي ويتواصل معايا بخصوص التسجيل.</span>
            </label>
            {errors.consent && (
              <p id="field-consent-error" className="field__error">
                {errors.consent}
              </p>
            )}
          </div>

          <div className="visually-hidden" aria-hidden="true">
            <input {...input('website')} name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
        </fieldset>

        <Privacy />

        <div className="form__submit">
          {hasErrors && (
            <p className="form__summary" role="alert">
              راجع الخانات المعلّمة.
            </p>
          )}
          {(status === 'duplicate' || canRetry) && <ResultPanel status={status} />}
          {!canRetry && (
            <button
              id="submit"
              type="submit"
              className="button button--primary button--block"
              aria-disabled={sending || undefined}
            >
              {sending ? SENDING_TEXT : 'ابعت التسجيل'}
            </button>
          )}
          <p className="visually-hidden" role="status">
            {sending ? SENDING_TEXT : ''}
          </p>
        </div>
      </form>
    </>
  )
}

export default function Register() {
  const [available, setAvailable] = useState(() => isConfigured())

  return (
    <section id="register" className="section section--surface" aria-labelledby="register-title">
      <div className="container register">
        <h2 id="register-title" tabIndex={-1}>
          سجّل خدمتك أو نشاطك
        </h2>
        {available ? (
          <RegisterForm onUnavailable={() => setAvailable(false)} />
        ) : (
          <>
            <ResultPanel status="not_configured" />
            <Privacy collecting={false} />
          </>
        )}
      </div>
    </section>
  )
}
