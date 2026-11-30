import { useEffect, useRef, useState } from 'react'
import { useContent } from '../content/context.js'
import { lockScroll } from '../lib/smooth.js'
import Icon from './Icon.jsx'

// The size the demo is designed for: it always renders at this width, then the whole phone is scaled.
const PHONE = { width: 410, height: 864 }
const SMALL = '(max-width: 40rem)'

function Frame({ url, title, loading }) {
  const [ready, setReady] = useState(false)
  return (
    <div className="live__view" data-ready={ready}>
      {!ready && <p role="status">{loading}</p>}
      <iframe src={url} title={title} sandbox="allow-scripts allow-same-origin" referrerPolicy="no-referrer" onLoad={() => setReady(true)} />
    </div>
  )
}

/** On a computer or tablet: a phone at its real proportions, no taller than the window. */
function Device(props) {
  const box = useRef(null)
  const [scale, setScale] = useState(0.7)
  useEffect(() => {
    const fit = () => setScale(Math.min(1, box.current.clientWidth / PHONE.width, Math.max(480, window.innerHeight - 120) / PHONE.height))
    const watch = new ResizeObserver(fit)
    watch.observe(box.current)
    window.addEventListener('resize', fit)
    return () => {
      watch.disconnect()
      window.removeEventListener('resize', fit)
    }
  }, [])
  return (
    <div className="live__fit" ref={box}>
      <div className="live__room" style={{ width: PHONE.width * scale, height: PHONE.height * scale }}>
        <div className="live__phone" style={{ transform: `scale(${scale})` }}>
          <div className="live__status" aria-hidden="true"><span>9:41</span><i /><b /></div>
          <Frame {...props} />
        </div>
      </div>
    </div>
  )
}

/** On a phone the demo takes the whole screen. */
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
  const [open, setOpen] = useState('')
  const frame = { url, title, loading: t.loading }
  const toggle = () => setOpen(open ? '' : window.matchMedia(SMALL).matches ? 'full' : 'device')
  return (
    <div className="live">
      {open === 'device' ? <Device {...frame} /> : children}
      <button type="button" className="button button--solid button--small" onClick={toggle}>
        <Icon name={open === 'device' ? 'grid' : 'phone'} />{open === 'device' ? t.liveStop : t.live}
      </button>
      {open === 'full' && <Full {...frame} close={() => setOpen('')} closeLabel={t.liveClose} />}
    </div>
  )
}
