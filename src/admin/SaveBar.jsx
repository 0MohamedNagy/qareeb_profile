import { useContext } from 'react'
import { AdminContext } from './context.js'
import { S } from './strings.js'

export default function SaveBar({ dirty, saving, note, saveLabel = S.save.save, onSave, onDiscard, canSave = dirty }) {
  const { uploading } = useContext(AdminContext)
  const message = saving ? S.save.saving
    : note?.error ? note.text
      : uploading ? S.save.waitUpload
        : dirty ? S.save.dirty : note?.text ?? S.save.clean

  return (
    <div className="savebar">
      <p role={note?.error ? 'alert' : 'status'} data-kind={note?.error ? 'error' : dirty ? 'dirty' : 'ok'}>{message}</p>
      {onDiscard && (
        <button type="button" className="button button--small" disabled={!dirty || saving || uploading > 0} onClick={onDiscard}>
          {S.save.discard}
        </button>
      )}
      <button type="button" className="button button--small button--solid" disabled={!canSave || saving || uploading > 0} onClick={onSave}>
        {saveLabel}
      </button>
    </div>
  )
}
