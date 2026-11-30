import { useEffect, useRef } from 'react'
import SignIn from './SignIn.jsx'
import { S } from './strings.js'

/** Covers the editor when the session ends, so unsaved work is not lost. */
export default function Reauth() {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal()
  }, [])
  return (
    // Escape must not dismiss it; browsers close on a repeated Escape anyway, so open it again.
    <dialog
      ref={ref}
      className="modal tone-a"
      onCancel={(event) => event.preventDefault()}
      onClose={() => ref.current?.isConnected && ref.current.showModal()}
    >
      <SignIn title={S.signIn.expiredTitle} note={S.signIn.expiredNote} />
    </dialog>
  )
}
