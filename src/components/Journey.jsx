import { lazy, Suspense, useRef, useState } from 'react'
import { useHold } from '../lib/hold.js'
import { useContent } from '../content/context.js'
import { useNear } from '../lib/motion.js'
import { accentOf, textOf } from '../lib/projects.js'
import Icon from './Icon.jsx'

const Prototype = lazy(() => import('../prototypes/index.jsx'))

const number = (n) => String(n).padStart(2, '0')

/**
 * Understand, design, ship: the visitor picks an idea and moves one phone through the three stages:
 * questions, the app as a wireframe, then the same app in full and working. On a screen with room
 * for it the scroll moves through the stages too.
 */
export default function Journey({ journey, words, lang }) {
  const { projects } = useContent()
  const ref = useRef(null)
  const near = useNear(ref)
  const [pick, setPick] = useState(0)
  const [stage, setStage] = useState(0)
  const ideas = (journey?.ideas ?? []).filter((item) => item.name)
  const stages = (journey?.stages ?? []).slice(0, words.length)
  const idea = ideas[pick] ?? ideas[0]
  const step = stages[stage] ?? stages[0]
  const { pinned, style, go } = useHold(ref, stages.length, setStage)
  if (!idea || !step) return null

  const last = stage === stages.length - 1
  const live = stage === 2
  // The app shown is one of the built-in projects, in that project's name and colour.
  const project = projects.find((item) => item.demo === idea.demo)
  const questions = [
    ['user', journey.who, idea.user],
    ['bulb', journey.decision, idea.choice],
    ['target', journey.pain, idea.problem],
  ]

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

      <ol className="journey__stages">
        {stages.map((_, index) => (
          <li key={index} data-passed={index <= stage}>
            <button type="button" aria-current={index === stage ? 'step' : undefined} onClick={() => go(index)}>
              <bdi dir="ltr" aria-hidden="true">{number(index + 1)}</bdi>
              <span>{words[index].replace(/[.。]$/, '')}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="journey__detail">
        <div aria-live="polite">
          <p key={stage}>{step.text}</p>
          <ul>
            {step.checks.filter(Boolean).map((check, index) => (
              <li key={`${stage}-${index}`} style={{ '--i': index }}><Icon name="check" />{check}</li>
            ))}
          </ul>
        </div>
        <div className="actions">
          {last ? (
            <>
              <a className="button button--solid button--lead" href="#contact">
                {journey.cta}<i aria-hidden="true"><Icon name="arrow" /></i>
              </a>
              <button type="button" className="button" onClick={() => go(0)}>{journey.again}</button>
            </>
          ) : (
            <button type="button" className="button button--solid button--lead" onClick={() => go(stage + 1)}>
              {journey.next}: {words[stage + 1].replace(/[.。]$/, '')}<i aria-hidden="true"><Icon name="arrow" /></i>
            </button>
          )}
        </div>
      </div>

      <div className="journey__demo">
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
          <div className="journey__app" data-on={stage > 0} data-live={live} inert={!live} data-lenis-prevent={live ? '' : undefined}>
            {near && project && (
              <Suspense fallback={null}>
                <Prototype key={`${project.demo}-${lang}`} demo={project.demo} lang={lang} accent={accentOf(project.accent)} name={textOf(project, lang, 'title')} />
              </Suspense>
            )}
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}
