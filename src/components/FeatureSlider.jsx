import { useEffect, useRef, useState } from 'react'
import { useContent } from '../content/context.js'
import { useReducedMotion } from '../lib/motion.js'
import { textOf } from '../lib/projects.js'
import FeatureCard from './FeatureCard.jsx'
import Icon from './Icon.jsx'

/**
 * The real apps side by side, one in front and the edge of the next showing. It swipes by hand and
 * moves on by itself: the bar on the current dot is the timer, so pausing it pauses the move.
 * It waits under the mouse, with keyboard focus inside or off screen, stops once the visitor takes
 * over, and never moves by itself under reduced motion.
 */
export default function FeatureSlider({ projects, lang }) {
  const { projectsText, ui } = useContent()
  const t = projectsText[lang]
  const track = useRef(null)
  const still = useReducedMotion()
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const [seen, setSeen] = useState(false)
  const count = projects.length
  const current = Math.min(active, count - 1)

  // The slide most in view is the current one, however it got there.
  useEffect(() => {
    const el = track.current
    if (!('IntersectionObserver' in window)) return undefined
    const slides = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.intersectionRatio >= 0.6) setActive([...el.children].indexOf(entry.target))
      },
      { root: el, threshold: 0.6 },
    )
    for (const slide of el.children) slides.observe(slide)
    const section = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.35 })
    section.observe(el)
    return () => {
      slides.disconnect()
      section.disconnect()
    }
  }, [count])

  // Scrolls only the track, never the page; the distance between centres works in both directions.
  const show = (index) => {
    const el = track.current
    const to = el.children[(index + count) % count].getBoundingClientRect()
    const box = el.getBoundingClientRect()
    el.scrollBy({ left: to.left + to.width / 2 - (box.left + box.width / 2), behavior: still ? 'auto' : 'smooth' })
  }
  const take = (index) => {
    setPlaying(false)
    show(index)
  }

  return (
    <div className="slider" role="group" aria-roledescription="carousel" aria-label={t.featured}
      onFocus={(event) => setFocus(event.target.matches(':focus-visible'))}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setFocus(false)}>
      <ul className="slider__track" ref={track}
        onPointerEnter={(event) => event.pointerType === 'mouse' && setHover(true)}
        onPointerLeave={() => setHover(false)}
        onPointerDown={() => setPlaying(false)}
        onWheel={(event) => Math.abs(event.deltaX) > Math.abs(event.deltaY) && setPlaying(false)}>
        {projects.map((project, index) => (
          <li key={project.slug} data-active={index === current}>
            <FeatureCard project={project} lang={lang} />
          </li>
        ))}
      </ul>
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
