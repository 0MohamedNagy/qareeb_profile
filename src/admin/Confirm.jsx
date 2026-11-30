import { useEffect, useRef } from 'react'
import { S } from './strings.js'

export default function Confirm({ title, text, ok, danger, onAnswer }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal()
  }, [])
  // Every way of closing (buttons, Escape) ends in onClose; only the confirm button says yes.
  const answer = (value) => ref.current.close(value ? 'yes' : '')
  return (
    <dialog ref={ref} className="modal tone-a" aria-labelledby="confirm-title" onClose={() => onAnswer(ref.current.returnValue === 'yes')}>
      <h2 id="confirm-title">{title}</h2>
      <p>{text}</p>
      <div className="actions">
        <button type="button" className="button button--small" autoFocus onClick={() => answer(false)}>{S.cancel}</button>
        <button type="button" className={`button button--small ${danger ? 'button--danger' : 'button--solid'}`} onClick={() => answer(true)}>{ok}</button>
      </div>
    </dialog>
  )
}
