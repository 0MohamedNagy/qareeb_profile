import { useEffect, useRef, useState } from 'react'
import { useContent } from '../content/context.js'
import { useNear, useReducedMotion } from '../lib/motion.js'
import { textOf } from '../lib/projects.js'
import { useSwipe } from '../lib/swipe.js'
import FeatureCard from './FeatureCard.jsx'
import Icon from './Icon.jsx'

/**
 * The real apps side by side, one in front and the edge of the next showing. The row moves with a
 * single transform (work.css places it from --at), so a slide costs the browser no layout or paint.
 * It swipes by finger, mouse or trackpad and moves on by itself: the bar on the current dot is the
 * timer, so pausing it pauses the move. It waits under the mouse, with keyboard focus inside or off
 * screen, stops once the visitor takes over, and never moves by itself under reduced motion.
 */
export default function FeatureSlider({ projects, lang }) {
  const { projectsText, ui } = useContent()
  const t = projectsText[lang]
  const view = useRef(null)
  const track = useRef(null)
  const still = useReducedMotion()
  const near = useNear(view, '600px')
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const [seen, setSeen] = useState(false)
  const count = projects.length
  const current = Math.min(active, count - 1)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined
    const io = new IntersectionObserver((entries) => setSeen(entries.at(-1).isIntersecting), { threshold: 0.35 })
    io.observe(view.current)
    return () => io.disconnect()
  }, [])

  const show = (index) => setActive((index + count) % count)
  const take = (index) => {
    setPlaying(false)
    show(index)
  }
  // 1 where the next slide lies to the left (Arabic), -1 where it lies to the right.
  const dir = lang === 'ar' ? 1 : -1
  useSwipe(view, track, {
    dir,
    first: current === 0,
    last: current === count - 1,
    // A swipe stops at the ends; the buttons go round.
    onStep: (step) => take(Math.max(0, Math.min(count - 1, current + step))),
    onGrab: () => setPlaying(false),
  })

  const keys = (event) => {
    const step = event.key === 'ArrowLeft' ? dir : event.key === 'ArrowRight' ? -dir : 0
    if (!step) return
    event.preventDefault()
    const index = (current + step + count) % count
    // Focus follows when it was on a card.
    if (track.current.contains(event.target)) track.current.children[index].querySelector('a')?.focus({ preventScroll: true })
    take(index)
  }

  return (
    <div className="slider" role="group" aria-roledescription="carousel" aria-label={t.featured} onKeyDown={keys}
      onFocus={(event) => setFocus(event.target.matches(':focus-visible'))}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setFocus(false)}>
      <div className="slider__view" ref={view} data-lenis-prevent-horizontal=""
        onPointerEnter={(event) => event.pointerType === 'mouse' && setHover(true)}
        onPointerLeave={() => setHover(false)}>
        <ul className="slider__track" ref={track} style={{ '--at': current, '--count': count, '--dir': dir }}>
          {projects.map((project, index) => (
            <li key={project.slug} data-active={index === current}
              onFocus={(event) => event.target.matches(':focus-visible') && show(index)}
              // The first press on a card at the side brings it forward; the next one opens it.
              onClickCapture={(event) => {
                if (index === current) return
                event.preventDefault()
                take(index)
              }}>
              <FeatureCard project={project} lang={lang} eager={near} />
            </li>
          ))}
        </ul>
      </div>
      <div className="slider__controls">
        <button type="button" className="slider__arrow slider__arrow--back" aria-label={t.previous} onClick={() => take(current - 1)}>
          <Icon name="arrow" />
        </button>
        <div className="slider__dots">
          {projects.map((project, index) => (
            <button type="button" key={project.slug} aria-label={textOf(project, lang, 'title')} aria-current={index === current} onClick={() => take(index)}>
              <i>
                {index === current && !still && playing && (
                  <b data-paused={hover || focus || !seen} onAnimationEnd={() => show(current + 1)} />
                )}
              </i>
            </button>
          ))}
        </div>
        <button type="button" className="slider__arrow" aria-label={t.next} onClick={() => take(current + 1)}>
          <Icon name="arrow" />
        </button>
        {!still && (
          <button type="button" className="slider__arrow" aria-label={playing ? ui[lang].pause : ui[lang].play} onClick={() => setPlaying(!playing)}>
            <Icon name={playing ? 'pause' : 'play'} />
          </button>
        )}
      </div>
    </div>
  )
}
