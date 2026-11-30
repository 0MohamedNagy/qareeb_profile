import { useRef, useState } from 'react'
import { useContent } from '../content/context.js'
import Icon from './Icon.jsx'

/** Uploaded screenshots in a phone frame: buttons or a sideways swipe move between them. */
export default function Screens({ shots, title, lang }) {
  const { projectsText } = useContent()
  const t = projectsText[lang]
  const [at, setAt] = useState(0)
  const start = useRef(null)
  const index = Math.min(at, shots.length - 1)
  const go = (step) => setAt((index + step + shots.length) % shots.length)
  const name = `${title}: ${t.screen} ${index + 1} / ${shots.length}`

  return (
    <div className="screens">
      <div
        className="screens__phone shot"
        onPointerDown={(event) => { start.current = event.clientX }}
        onPointerUp={(event) => {
          const moved = event.clientX - start.current
          start.current = null
          if (Math.abs(moved) < 40 || shots.length < 2) return
          // Swiping towards the reading start goes forward.
          go((moved < 0) === (lang === 'en') ? 1 : -1)
        }}
      >
        <img key={index} src={shots[index]} alt={name} draggable="false" />
      </div>
      {shots.length > 1 && (
        <div className="screens__nav">
          <button type="button" className="tool screens__prev" aria-label={t.previous} onClick={() => go(-1)}><Icon name="arrow" /></button>
          <span aria-live="polite"><bdi dir="ltr">{index + 1} / {shots.length}</bdi></span>
          <button type="button" className="tool" aria-label={t.next} onClick={() => go(1)}><Icon name="arrow" /></button>
        </div>
      )}
    </div>
  )
}
