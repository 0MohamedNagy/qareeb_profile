import { lazy, useEffect, useRef } from 'react'
import Backdrop from '../components/Backdrop.jsx'
import BrandIcon from '../components/BrandIcon.jsx'
import { DemoBoundary } from '../components/ErrorBoundary.jsx'
import Icon from '../components/Icon.jsx'
import LiveDemo from '../components/LiveDemo.jsx'
import Picture from '../components/Picture.jsx'
import ProjectArt from '../components/ProjectArt.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Screens from '../components/Screens.jsx'
import WebDemos from '../components/WebDemos.jsx'
import { useContent } from '../content/context.js'
import { brandOf } from '../lib/brands.js'
import { embedUrl } from '../lib/embed.js'
import { categoryIcon, skillIcon } from '../lib/iconFor.js'
import { clamp, onScrollFrame } from '../lib/motion.js'
import { accentStyle, related, textOf } from '../lib/projects.js'
import { imageUrl, shortUrl, webUrl } from '../lib/url.js'
import { DEMOS, FULL, SYSTEMS } from '../prototypes/ids.js'
import '../styles/trust.css'

const Prototype = lazy(() => import('../prototypes/index.jsx'))

function Progress({ target, label }) {
  const bar = useRef(null)
  useEffect(
    () =>
      onScrollFrame(() => {
        const box = target.current.getBoundingClientRect()
        const value = clamp(-box.top / (box.height - window.innerHeight || 1))
        bar.current.style.setProperty('--p', value.toFixed(4))
        bar.current.setAttribute('aria-valuenow', String(Math.round(value * 100)))
      }),
    [target],
  )
  return <div className="reading" ref={bar} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} />
}

export default function CaseStudy({ project, list, lang }) {
  const { projectsText } = useContent()
  const t = projectsText[lang]
  const ref = useRef(null)
  const title = textOf(project, lang, 'title')
  const summary = textOf(project, lang, 'summary')
  const role = textOf(project, lang, 'role')
  const category = textOf(project, lang, 'category')
  const features = (project[lang]?.features?.some(Boolean) ? project[lang] : project[lang === 'ar' ? 'en' : 'ar'])?.features?.filter(Boolean) ?? []
  const stack = project.stack?.filter(Boolean) ?? []
  const links = (project.links ?? []).filter((link) => webUrl(link.url))
  const full = FULL.includes(project.demo)
  const shots = full ? [] : project.screens?.filter((url) => imageUrl(url)) ?? []
  const demo = !shots.length && DEMOS.includes(project.demo)
  const others = related(list, project)
  const live = embedUrl(project.embed)
  // A demo of a real app is a tour of its designs, not something of ours to try.
  const tour = full && demo
  const tryTitle = tour ? t.screensTitle : t.tryIt
  const gallery = shots.length > 0 && <Screens key={project.slug} shots={shots} title={title} lang={lang} />

  return (
    <article className="page case tone-a backdrop-host" style={accentStyle(project)} ref={ref} aria-labelledby="page-title">
      <Progress target={ref} label={t.progress} />
      <Backdrop variant="light" />
      <div className="wrap case__body">
      <header className="case__head">
        <div className="case__top">
          <a className="back" href="/projects"><Icon name="arrow" />{t.back}</a>
          <p className="case__num" dir="ltr"><strong>{project.number}</strong> / {String(list.length).padStart(2, '0')}</p>
        </div>
        <div className="case__title">
          <span aria-hidden="true">{title}</span>
          <h1 id="page-title">
            <Picture className="glyph" src={project.icon} />
            {title}
          </h1>
        </div>
        {project.concept && (
          <div className="case__ours">
            <span className="card__ours"><Icon name="layers" />{t.ours}</span>
            {demo && <p>{t.oursNote}</p>}
          </div>
        )}
        {summary && <p className="case__summary">{summary}</p>}
        <div className="case__meta">
          <dl>
            {role && <div><dt>{t.role}</dt><dd><Icon name="user" />{role}</dd></div>}
            {category && <div><dt>{t.category}</dt><dd><Icon name={categoryIcon(project.en?.category, project.ar?.category)} />{category}</dd></div>}
          </dl>
        </div>
      </header>

        <section className="case__demo" aria-label={shots.length ? t.screens : demo ? tryTitle : title}>
          <div className="case__stage">
            {live ? <LiveDemo key={project.slug} url={live} title={title} lang={lang}>{gallery}</LiveDemo> : gallery}
            {demo && (
              <DemoBoundary key={project.slug} lang={lang} fallback={<div className="case__wait" />}>
                <Prototype demo={project.demo} lang={lang} accent={project.accent} name={title} />
              </DemoBoundary>
            )}
            {!shots.length && !demo && (imageUrl(project.cover)
              ? <Picture className="case__cover" src={project.cover} />
              : <ProjectArt seed={String(project.id)} />)}
          </div>
        </section>

        <div className="case__text">
          {demo && (
            <section className="case__try">
              <h2>{tryTitle}</h2>
              <p>{tour ? t.screensNote : t.tryHint}</p>
            </section>
          )}
          {shots.length > 0 && imageUrl(project.cover) && <Picture className="case__cover" src={project.cover} />}
          {features.length > 0 && (
            <section>
              <h2>{t.features}</h2>
              <ol className="features">
                {features.map((feature, index) => <li key={index}>{feature}</li>)}
              </ol>
            </section>
          )}
          {stack.length > 0 && (
            <section>
              <h2>{project.concept ? t.suggested : t.stack}</h2>
              <ul className="tags">{stack.map((tag, index) => (
                  <li key={index}>
                    {brandOf(tag) ? <BrandIcon brand={brandOf(tag)} /> : <Icon name={skillIcon(tag)} />}
                    <bdi dir="ltr">{tag}</bdi>
                  </li>
                ))}</ul>
            </section>
          )}
          {links.length > 0 && (
            <section>
              <h2>{t.links}</h2>
              <ul className="actions">
                {links.map((link) => (
                  <li key={link.url}>
                    <a className="button button--small" href={link.url} target="_blank" rel="noreferrer">
                      <bdi>{link.label || shortUrl(link.url)}</bdi><Icon name="out" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      {demo && SYSTEMS.includes(project.demo) && <WebDemos key={project.slug} project={project} lang={lang} title={title} />}

      <aside className="wrap invite" aria-labelledby="invite-title">
        <p id="invite-title">{t.invite}</p>
        <a className="button button--solid button--lead" href="/#contact">
          {t.start}<i aria-hidden="true"><Icon name="arrow" /></i>
        </a>
      </aside>

      {others.length > 0 && (
        <section className="section related tone-b backdrop-host" aria-labelledby="related-title">
          <Backdrop variant="shapes" />
          <div className="wrap">
            <div className="related__head">
              <h2 id="related-title">{t.related}</h2>
              <a className="button button--small" href="/projects">{t.viewAll}<Icon name="arrow" /></a>
            </div>
            <ul className="cards">
              {others.map((item, index) => <ProjectCard key={item.slug} project={item} lang={lang} index={index} />)}
            </ul>
          </div>
        </section>
      )}
    </article>
  )
}
