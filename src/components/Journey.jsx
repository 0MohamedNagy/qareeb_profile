import { lazy, useEffect, useRef, useState } from 'react'
import { useHold } from '../lib/hold.js'
import { useContent } from '../content/context.js'
import { jumpTo } from '../lib/smooth.js'
import { onScrollFrame, useNear } from '../lib/motion.js'
import { useMediaQuery } from '../lib/useMediaQuery.js'
import { accentOf, listProjects, textOf } from '../lib/projects.js'
import { DemoBoundary } from './ErrorBoundary.jsx'
import Icon from './Icon.jsx'

const Prototype = lazy(() => import('../prototypes/index.jsx'))


/**
 * From an idea to a finished system in four stages: understand, sketch, build, launch. The visitor
 * picks an idea and moves one phone through them: questions, the app as a wireframe, the same app
 * working, then published. A stage is reached from the stepper, the next and back buttons, or a
 * sideways swipe on the text; on a wide screen the scroll moves through the stages too.
 */
export default function Journey({ journey, words, lang }) {
  const content = useContent()
  const projects = listProjects(content)
  const ref = useRef(null)
  const near = useNear(ref)
  const [pick, setPick] = useState(0)
  const [stage, setStage] = useState(0)
  const ideas = (journey?.ideas ?? []).filter((item) => item.name)
  const stages = (journey?.stages ?? []).slice(0, words.length)
  const idea = ideas[pick] ?? ideas[0]
  const step = stages[stage] ?? stages[0]
  const { pinned, style, go } = useHold(ref, stages.length, setStage, '.journey__stages')
  // What a button changed, said once to screen readers; scrolling through stays quiet.
  const [said, setSaid] = useState(null)
  const primary = useRef(null)
  const touch = useRef(null)
  const wide = useMediaQuery('(min-width: 60rem)')
  const refocus = useRef(false)
  useEffect(() => {
    if (!refocus.current) return
    refocus.current = false
    primary.current?.querySelector('[data-on="true"] :is(a, button)')?.focus({ preventScroll: true })
  }, [stage])
  // Phones and tablets: the phone and the stage names stay put while the text of each stage scrolls past,
  // and the stage follows the text. Wide screens hold the whole block instead (useHold).
  const scrolly = !wide
  const aim = useRef(-1)
  useEffect(() => {
    if (!scrolly) return undefined
    const root = ref.current
    const texts = [...root.querySelectorAll('.journey__detail > div')]
    const fixed = root.querySelector('.journey__sticky')
    if (!fixed || texts.length === 0) return undefined
    let shown = -1
    const own = () => { aim.current = -1 }
    window.addEventListener('touchstart', own, { passive: true })
    window.addEventListener('wheel', own, { passive: true })
    const stop = onScrollFrame(() => {
      const bottom = fixed.getBoundingClientRect().bottom
      const line = bottom + Math.max(0, window.innerHeight - bottom) * 0.45
      let at = 0
      texts.forEach((text, index) => { if (text.getBoundingClientRect().top <= line) at = index })
      if (aim.current >= 0) {
        if (at !== aim.current) return
        aim.current = -1
      }
      if (at !== shown) {
        shown = at
        setStage(at)
      }
    })
    return () => {
      stop()
      window.removeEventListener('touchstart', own)
      window.removeEventListener('wheel', own)
    }
  }, [scrolly, stages.length]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!idea || !step) return null

  const last = stage === stages.length - 1
  // A sideways swipe on the text moves between the stages: toward where the next one is.
  const swipeStart = (event) => { touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY } }
  const swipeEnd = (event) => {
    const from = touch.current
    touch.current = null
    if (!from) return
    const dx = event.changedTouches[0].clientX - from.x
    const dy = event.changedTouches[0].clientY - from.y
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.5) return
    const next = (dx < 0) !== (lang === 'ar')
    const to = stage + (next ? 1 : -1)
    if (to >= 0 && to < stages.length) choose(to)
  }
  const word = (index) => (words[index] ?? '').replace(/[.。]$/, '')
  const choose = (index) => {
    // The pressed button may be the one that is about to be swapped out.
    refocus.current = Boolean(primary.current?.contains(document.activeElement))
    setSaid({ lang, text: stages[index]?.text ?? '' })
    if (scrolly) {
      // Scroll the stage's text under the phone; the scroll then shows the stage.
      const text = ref.current.querySelectorAll('.journey__detail > div')[index]
      const bottom = ref.current.querySelector('.journey__sticky').getBoundingClientRect().bottom
      aim.current = index
      setStage(index)
      jumpTo(window.scrollY + text.getBoundingClientRect().top - bottom - 8, true)
      return
    }
    go(index)
    // Not held: bring the stage names and the phone back on screen if they scrolled away.
    const list = ref.current.querySelector('.journey__stages')
    if (!pinned && list.getBoundingClientRect().top < 72) jumpTo(list, true)
  }
  const live = stage >= 2
  const launched = last
  // The app shown is one of the built-in projects, in that project's name and colour.
  const project = projects.find((item) => item.demo === idea.demo)
  const questions = [
    ['user', journey.who, idea.user],
    ['bulb', journey.decision, idea.choice],
    ['target', journey.pain, idea.problem],
  ]

  // All stages share one cell, so nothing remounts and the height never changes.
  const parts = {
    detail: (
        <div key="detail" className="journey__detail" onTouchStart={swipeStart} onTouchEnd={swipeEnd}>
          {stages.map((item, index) => (
            <div key={index} data-on={index === stage} inert={!scrolly && index !== stage}>
              <p>{item.text}</p>
              <h4 className="journey__gets">{journey.gets}</h4>
              <ul>
                {item.checks.filter(Boolean).map((check, at) => (
                  <li key={at} style={{ '--i': at }}><Icon name="check" />{check}</li>
                ))}
              </ul>
            </div>
          ))}
          <p className="sr-only" aria-live="polite">{said?.lang === lang ? said.text : ''}</p>
        </div>
    ),
    actions: (
        <div key="actions" className="journey__actions" ref={primary}>
          <div className="actions actions--steps" data-on={!last && !scrolly} inert={last || scrolly}>
            {stage > 0 && (
              <button type="button" className="button button--back" onClick={() => choose(stage - 1)} aria-label={`${journey.back}: ${word(stage - 1)}`}>
                <Icon name="arrow" />
              </button>
            )}
            <button type="button" className="button button--solid button--lead" onClick={() => choose(Math.min(stage + 1, stages.length - 1))}>
              {journey.next}: {word(Math.min(stage + 1, stages.length - 1))}<i aria-hidden="true"><Icon name="arrow" /></i>
            </button>
          </div>
          <div className="actions actions--end" data-on={last || scrolly} inert={!last && !scrolly}>
            <a className="button button--solid button--lead" href="#contact">
              {journey.cta}<i aria-hidden="true"><Icon name="arrow" /></i>
            </a>
            {project?.slug && journey.open && (
              <a className="button" href={`/projects/${encodeURIComponent(project.slug)}`}>{journey.open}</a>
            )}
            <button type="button" className="button" onClick={() => choose(0)}>{journey.again}</button>
          </div>
        </div>
    ),
    demo: (
        <div key="demo" className="journey__demo">
          <div className="journey__phone">
            <div className="journey__notes" data-on={stage === 0} inert={stage !== 0}>
              <dl key={pick}>
                {questions.map(([icon, question, answer], index) => (
                  <div key={icon} style={{ '--i': index }}>
                    <dt><Icon name={icon} />{question}</dt>
                    <dd>{answer}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="journey__live" data-on={launched} aria-hidden="true"><Icon name="rocket" />{journey.live}</p>
            <div className="journey__app" data-on={stage > 0} data-live={live} inert={!live}>
              {/* Not keyed by language: switching it keeps the demo on the tab it was on. */}
              {near && project && (
                <DemoBoundary key={project.demo} lang={lang}>
                  <Prototype demo={project.demo} lang={lang} accent={accentOf(project.accent)} name={textOf(project, lang, 'title')} />
                </DemoBoundary>
              )}
            </div>
          </div>
        </div>
    ),
  }

  const stepper = (
    <ol className="journey__stages" style={{ '--done': (stage + 1) / stages.length, '--count': stages.length }}>
      {stages.map((_, index) => (
        <li key={index} style={{ '--i': index }}>
          <button type="button" aria-current={index === stage ? 'step' : undefined} data-done={index < stage || undefined} onClick={() => choose(index)}>
            <i className="journey__dot" aria-hidden="true"><Icon name={index < stage ? 'check' : (stages[index].icon || 'bulb')} /></i>
            <span>{word(index)}</span>
          </button>
        </li>
      ))}
    </ol>
  )

  return (
    <div className="journey-track" data-pinned={pinned || undefined} style={{ ...style, '--steps': stages.length }}>
    <div className="journey" data-stage={stage} ref={ref}>
      <div className="journey__pick">
        <p id="journey-pick">{journey.pick}</p>
        <div role="group" aria-labelledby="journey-pick">
          {ideas.map((item, index) => (
            <button type="button" key={index} aria-pressed={item === idea} onClick={() => setPick(index)}>
              <Icon name={item.icon} />{item.name}
            </button>
          ))}
        </div>
      </div>

      {wide && stepper}

      {!wide && (
        <div className="journey__sticky">
          {stepper}
          {parts.demo}
        </div>
      )}

      {/* Source order follows what is seen, so the Tab key does too: beside the phone on wide
          screens, under it on narrow ones. Keys keep the app running when the order changes. */}
      {(wide ? ['detail', 'actions', 'demo'] : ['detail', 'actions']).map((part) => parts[part])}
    </div>
    </div>
  )
}
