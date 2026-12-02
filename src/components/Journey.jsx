import { lazy, useEffect, useRef, useState } from 'react'
import { useHold } from '../lib/hold.js'
import { useContent } from '../content/context.js'
import { jumpTo } from '../lib/smooth.js'
import { useNear } from '../lib/motion.js'
import { useMediaQuery } from '../lib/useMediaQuery.js'
import { accentOf, listProjects, textOf } from '../lib/projects.js'
import { DemoBoundary } from './ErrorBoundary.jsx'
import Icon from './Icon.jsx'

const Prototype = lazy(() => import('../prototypes/index.jsx'))


/**
 * Understand, design, ship: the visitor picks an idea and moves one phone through the three stages:
 * questions, the app as a wireframe, then the same app in full and working. On a screen with room
 * for it the scroll moves through the stages too.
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
  const wide = useMediaQuery('(min-width: 60rem)')
  const refocus = useRef(false)
  useEffect(() => {
    if (!refocus.current) return
    refocus.current = false
    primary.current?.querySelector('[data-on="true"] :is(a, button)')?.focus({ preventScroll: true })
  }, [stage])
  if (!idea || !step) return null

  const last = stage === stages.length - 1
  const word = (index) => (words[index] ?? '').replace(/[.。]$/, '')
  const choose = (index) => {
    // The pressed button may be the one that is about to be swapped out.
    refocus.current = Boolean(primary.current?.contains(document.activeElement))
    setSaid({ lang, text: stages[index]?.text ?? '' })
    go(index)
    // Not held (phones): bring the stage names and the phone back on screen if they scrolled away.
    const list = ref.current.querySelector('.journey__stages')
    if (!pinned && list.getBoundingClientRect().top < 72) jumpTo(list, true)
  }
  const live = stage === 2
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
        <div key="detail" className="journey__detail">
          {stages.map((item, index) => (
            <div key={index} data-on={index === stage} inert={index !== stage}>
              <p>{item.text}</p>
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
          <div className="actions" data-on={!last} inert={last}>
            <button type="button" className="button button--solid button--lead" onClick={() => choose(Math.min(stage + 1, stages.length - 1))}>
              {journey.next}: {word(Math.min(stage + 1, stages.length - 1))}<i aria-hidden="true"><Icon name="arrow" /></i>
            </button>
          </div>
          <div className="actions" data-on={last} inert={!last}>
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

  return (
    <div className="journey-track" data-pinned={pinned || undefined} style={style}>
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

      <ol className="journey__stages" style={{ '--done': (stage + 1) / stages.length, '--count': stages.length }}>
        {stages.map((_, index) => (
          <li key={index} style={{ '--i': index }}>
            <button type="button" aria-current={index === stage ? 'step' : undefined} onClick={() => choose(index)}>
              <span>{word(index)}</span>
            </button>
          </li>
        ))}
      </ol>

      {/* Source order follows what is seen, so the Tab key does too: beside the phone on wide
          screens, under it on narrow ones. Keys keep the app running when the order changes. */}
      {(wide ? ['detail', 'actions', 'demo'] : ['demo', 'actions', 'detail']).map((part) => parts[part])}
    </div>
    </div>
  )
}
