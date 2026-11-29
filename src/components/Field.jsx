/** Label, optional help, the control (render prop) and its error, wired for screen readers. */
export default function Field({ name, label, help, error, children }) {
  const id = `field-${name}`
  const helpId = help ? `${id}-help` : null
  const errorId = error ? `${id}-error` : null
  const control = {
    id,
    name,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': [helpId, errorId].filter(Boolean).join(' ') || undefined,
  }

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {help && (
        <p id={helpId} className="field__help">
          {help}
        </p>
      )}
      {children(control)}
      {error && (
        <p id={errorId} className="field__error">
          {error}
        </p>
      )}
    </div>
  )
}
