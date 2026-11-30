import { useEffect, useRef, useState } from 'react'
import { useContent } from '../content/context.js'
import { lockScroll } from '../lib/smooth.js'
import Icon from './Icon.jsx'

function Frame({ url, title, loading }) {
  const [ready, setReady] = useState(false)
  return (
    <div className="live__view" data-ready={ready}>
      {!ready && <p role="status">{loading}</p>}
      <iframe src={url} title={title} sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer" onLoad={() => setReady(true)} />
    </div>
  )
}

/** The demo takes the whole window and lays itself out: a bare app on a phone, its own stage on wider screens. */
function Full({ close, closeLabel, ...props }) {
  const dialog = useRef(null)
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    const unlock = lockScroll()
    return () => {
      unlock()
      node.close()
    }
  }, [])
  return (
    <dialog className="live__full" ref={dialog} aria-label={props.title} onCancel={(event) => { event.preventDefault(); close() }}>
      <div className="live__bar">
        <bdi>{props.title}</bdi>
        <button type="button" className="button button--small" onClick={close}>{closeLabel}</button>
      </div>
      <Frame {...props} />
    </dialog>
  )
}

/**
 * Screenshots first. The live demo is another site, so it loads only when the visitor asks for it.
 */
export default function LiveDemo({ url, title, lang, children }) {
  const { projectsText } = useContent()
  const t = projectsText[lang]
  const [open, setOpen] = useState(false)
  return (
    <div className="live">
      {children}
      <button type="button" className="button button--solid button--small" onClick={() => setOpen(true)}>
        <Icon name="phone" />{t.live}
      </button>
      {open && <Full url={url} title={title} loading={t.loading} close={() => setOpen(false)} closeLabel={t.liveClose} />}
    </div>
  )
}
