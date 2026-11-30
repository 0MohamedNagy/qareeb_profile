// "How I work". On wide, tall screens the section pins and the steps travel sideways with the
// scroll (GSAP ScrollTrigger, loaded on demand). Elsewhere, and with reduced motion, they stack.
import { useEffect, useRef, useState } from 'react'
import { useContent } from '../content/context.js'
import { useReducedMotion } from '../lib/motion.js'
import { useMediaQuery } from '../lib/useMediaQuery.js'
import SectionHead from './SectionHead.jsx'

/** The app being assembled: one more layer lights up at each step. */
function Layers({ step, total }) {
  return (
    <svg className="step__art" viewBox={`0 0 120 ${48 + total * 11}`} aria-hidden="true" focusable="false">
      {Array.from({ length: total }, (_, i) => total - 1 - i).map((i) => (
        <path key={i} className={i < step ? 'is-on' : undefined} data-top={i === step - 1} d={`M60 ${6 + (total - 1 - i) * 11} 112 ${24 + (total - 1 - i) * 11} 60 ${42 + (total - 1 - i) * 11} 8 ${24 + (total - 1 - i) * 11}z`} />
      ))}
    </svg>
  )
}

export default function Process({ lang }) {
  const { process: steps, processText } = useContent()
  const t = processText[lang]
  const shown = steps.filter((step) => step[lang]?.title)
  const section = useRef(null)
  const track = useRef(null)
  const bar = useRef(null)
  const still = useReducedMotion()
  const roomy = useMediaQuery('(min-width: 60rem) and (min-height: 37rem)')
  const [pinned, setPinned] = useState(false)
  const wanted = roomy && !still && shown.length > 1

  useEffect(() => {
    if (!wanted) return undefined
    let cancelled = false
    let cleanup = null
    Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return
        gsap.registerPlugin(ScrollTrigger)
        const el = section.current
        const row = track.current
        el.dataset.pinned = 'true'
        const distance = () => Math.max(0, row.scrollWidth - row.parentElement.clientWidth)
        const measure = () => {
          el.style.height = `${el.firstElementChild.offsetHeight + distance()}px`
        }
        measure()
        ScrollTrigger.addEventListener('refreshInit', measure)
        const context = gsap.context(() => {
          gsap.to(row, {
            // From `lang`: the document's direction is updated just after this effect runs.
            x: () => (lang === 'ar' ? distance() : -distance()),
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top top',
              end: () => `+=${distance()}`,
              scrub: 0.5,
              invalidateOnRefresh: true,
              onUpdate: (self) => bar.current?.style.setProperty('--p', self.progress.toFixed(4)),
            },
          })
        })
        // Anything above that changes height moves the trigger points.
        let height = 0
        let timer = 0
        const watch = new ResizeObserver(([entry]) => {
          if (Math.abs(entry.contentRect.height - height) < 2) return
          height = entry.contentRect.height
          clearTimeout(timer)
          timer = setTimeout(() => ScrollTrigger.refresh(), 200)
        })
        watch.observe(document.body)
        ScrollTrigger.refresh()
        setPinned(true)
        window.dispatchEvent(new Event('layoutchange'))
        cleanup = () => {
          clearTimeout(timer)
          watch.disconnect()
          ScrollTrigger.removeEventListener('refreshInit', measure)
          context.revert()
          delete el.dataset.pinned
          el.style.height = ''
          setPinned(false)
        }
      })
      .catch(() => {}) // the stacked list remains
    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [wanted, lang, shown.length])

  if (!shown.length) return null

  return (
    <section className="process tone-a" id="process" aria-labelledby="process-title" ref={section}>
      <div className="process__view">
        <div className="wrap"><SectionHead id="process-title" label={t.label} title={t.title} lead={t.lead} /></div>
        <div className="process__window">
          <ol className="process__track" ref={track}>
            {shown.map((step, index) => (
              <li className="step" key={index}>
                <div className="step__top">
                  <span className="step__num" aria-hidden="true">{index + 1}</span>
                  <Layers step={index + 1} total={shown.length} />
                </div>
                <h3>{step[lang].title}</h3>
                <p>{step[lang].text}</p>
              </li>
            ))}
          </ol>
        </div>
        {pinned && <div className="wrap"><div className="process__bar" ref={bar} aria-hidden="true"><i /></div></div>}
      </div>
    </section>
  )
}
