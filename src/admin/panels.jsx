// One form per dashboard tab (listed in tabs.js). `section(key)` returns the lens of a portfolio.js export.
import { lens } from './model.js'
import { Both, Checkbox, Field, ImageField, List, Texts } from './fields.jsx'
import { S } from './strings.js'

const f = S.f

function Group({ title, children }) {
  return (
    <section className="block">
      {title && <h2>{title}</h2>}
      {children}
    </section>
  )
}

export function Profile({ section }) {
  const profile = section('profile')
  return (
    <>
      <Group>
        <Both label={f.name} ar={profile.at('name').at('ar')} en={profile.at('name').at('en')} />
        <Both label={f.jobTitle} ar={profile.at('title').at('ar')} en={profile.at('title').at('en')} />
        <ImageField label={f.photo} fields={profile.at('photo')} />
      </Group>
      <Group>
        <p className="field__hint">{f.optional}</p>
        <Field label={f.github} field={profile.at('github')} type="url" />
        <Field label={f.email} field={profile.at('email')} type="email" />
        <Field label={f.linkedin} field={profile.at('linkedin')} type="url" />
      </Group>
    </>
  )
}

export function Hero({ section }) {
  const stats = section('stats')
  return (
    <>
      <Group>
        <Texts root={section('hero')} items={[['eyebrow', f.eyebrow], ['headline', f.headline, true], ['lead', f.lead, true], ['primary', f.primary], ['secondary', f.secondary]]} />
      </Group>
      <Group>
        <List title={f.stats} noun={f.stat} lists={[stats]} blank={{ value: '', ar: '', en: '' }} level={2}>
          {([stat]) => (
            <>
              <Field label={f.value} field={stat.at('value')} dir="ltr" />
              <Both label={f.caption} ar={stat.at('ar')} en={stat.at('en')} />
            </>
          )}
        </List>
      </Group>
    </>
  )
}

/** A point's two languages share one icon. */
export function About({ section }) {
  const about = section('about')
  const ar = about.at('ar')
  const en = about.at('en')
  const lines = (name, title, noun, multiline) => (
    <Group>
      <List title={title} noun={noun} lists={[ar.at(name), en.at(name)]} blank="" level={2}>
        {([a, b]) => <Both label={noun} ar={a} en={b} multiline={multiline} />}
      </List>
    </Group>
  )
  return (
    <>
      <Group><Texts root={about} items={[['label', f.label]]} /></Group>
      {lines('title', f.titleLines, f.line)}
      {lines('body', f.body, f.paragraph, true)}
      <Group>
        <List title={f.facts} noun={f.fact} lists={[ar.at('facts'), en.at('facts')]} blank={{ value: '', label: '' }} level={2}>
          {([a, b]) => (
            <>
              <Both label={f.value} ar={a.at('value')} en={b.at('value')} />
              <Both label={f.caption} ar={a.at('label')} en={b.at('label')} />
            </>
          )}
        </List>
      </Group>
      <Group>
        <List title={f.points} noun={f.point} lists={[ar.at('points'), en.at('points')]} blank={{ title: '', text: '' }} level={2}>
          {([a, b]) => (
            <>
              <Both label={f.pointTitle} ar={a.at('title')} en={b.at('title')} />
              <Both label={f.pointText} ar={a.at('text')} en={b.at('text')} multiline />
              <ImageField label={f.icon} fields={[a.at('icon'), b.at('icon')]} />
            </>
          )}
        </List>
      </Group>
    </>
  )
}

const newJob = {
  company: '', current: false, url: '',
  ar: { role: '', about: '', points: [] },
  en: { role: '', about: '', points: [] },
}

export function Experience({ section }) {
  return (
    <>
      <Group title={f.sectionTexts}>
        <Texts root={section('experienceText')} items={[['label', f.label], ['title', f.title], ['now', f.now]]} />
      </Group>
      <Group>
        <List title={f.jobs} noun={f.job} lists={[section('experience')]} blank={newJob} level={2}>
          {([job]) => {
            const ar = job.at('ar')
            const en = job.at('en')
            return (
              <>
                <Field label={f.company} field={job.at('company')} />
                <Checkbox label={f.current} field={job.at('current')} />
                <Field label={f.url} field={job.at('url')} type="url" />
                <Texts root={job} items={[['role', f.role], ['about', f.aboutCompany, true]]} />
                <List title={f.duties} noun={f.point} lists={[ar.at('points'), en.at('points')]} blank="">
                  {([a, b]) => <Both label={f.point} ar={a} en={b} />}
                </List>
              </>
            )
          }}
        </List>
      </Group>
    </>
  )
}

/** A skill is stored as a name, or { name, icon }; the form always edits the second shape. */
function asObject(item) {
  const object = (value) => (typeof value === 'string' ? { name: value, icon: '' } : { name: '', icon: '', ...value })
  return lens(object(item.value), (next) =>
    item.set((old) => (typeof next === 'function' ? next(object(old)) : next)),
  )
}

export function Skills({ section }) {
  return (
    <>
      <Group title={f.sectionTexts}>
        <Texts root={section('skillsText')} items={[['label', f.label], ['title', f.title]]} />
      </Group>
      <Group>
        <List title={f.groups} noun={f.group} lists={[section('skills')]} blank={{ group: { ar: '', en: '' }, items: [] }} level={2}>
          {([set]) => (
            <>
              <Both label={f.groupName} ar={set.at('group').at('ar')} en={set.at('group').at('en')} />
              <List title={f.skills} noun={f.skill} lists={[set.at('items')]} blank="">
                {([item]) => {
                  const skill = asObject(item)
                  return (
                    <>
                      <Field label={f.skillName} field={skill.at('name')} />
                      <ImageField label={f.icon} fields={skill.at('icon')} />
                    </>
                  )
                }}
              </List>
            </>
          )}
        </List>
      </Group>
    </>
  )
}

const newService = { icon: '', ar: { title: '', text: '', tags: [] }, en: { title: '', text: '', tags: [] } }

export function Services({ section }) {
  return (
    <>
      <Group title={f.sectionTexts}>
        <Texts root={section('servicesText')} items={[['label', f.label], ['title', f.title], ['lead', f.sectionLead, true]]} />
      </Group>
      <Group>
        <List title={f.services} noun={f.service} lists={[section('services')]} blank={newService} level={2}>
          {([service]) => (
            <>
              <Texts root={service} items={[['title', f.title], ['text', f.serviceText, true]]} />
              <List title={f.tags} noun={f.tag} lists={[service.at('ar').at('tags'), service.at('en').at('tags')]} blank="">
                {([a, b]) => <Both label={f.tag} ar={a} en={b} />}
              </List>
              <ImageField label={f.icon} fields={service.at('icon')} hint={`${f.serviceIconHint} ${S.upload.hint}`} />
            </>
          )}
        </List>
      </Group>
    </>
  )
}

export function Process({ section }) {
  return (
    <>
      <Group title={f.sectionTexts}>
        <Texts root={section('processText')} items={[['label', f.label], ['title', f.title], ['lead', f.sectionLead, true]]} />
      </Group>
      <Group>
        <List title={f.steps} noun={f.step} lists={[section('process')]} blank={{ ar: { title: '', text: '' }, en: { title: '', text: '' } }} level={2}>
          {([step]) => <Texts root={step} items={[['title', f.title], ['text', f.stepText, true]]} />}
        </List>
      </Group>
    </>
  )
}

const PROJECT_TEXTS = ['label', 'title', 'conceptNote', 'concept', 'empty', 'viewAll', 'allTitle', 'count', 'filter', 'all', 'back', 'role', 'category', 'features', 'stack', 'suggested', 'links', 'tryIt', 'tryHint', 'screens', 'screen', 'previous', 'next', 'related', 'progress']

export function ProjectTexts({ section }) {
  const texts = section('projectsText')
  return (
    <>
      <Group>
        <Checkbox label={f.showSamples} field={texts.at('showSamples')} hint={f.showSamplesHint} />
      </Group>
      <details className="block">
        <summary>{f.sectionTexts}</summary>
        <Texts root={texts} items={PROJECT_TEXTS.map((name) => [name, f.projectText[name], name === 'conceptNote' || name === 'tryHint'])} />
      </details>
    </>
  )
}

export function Contact({ section }) {
  return (
    <Group>
      <Texts root={section('contact')} items={[['label', f.label], ['title', f.title], ['accent', f.accent], ['note', f.note, true], ['github', f.githubLabel], ['email', f.emailLabel], ['copy', f.copy], ['copied', f.copied], ['linkedin', f.linkedinLabel]]} />
    </Group>
  )
}

export function Interface({ section }) {
  const ui = section('ui')
  return (
    <>
      <Group title={f.nav}>
        {['about', 'services', 'work', 'experience', 'skills', 'contact'].map((name) => (
          <Both key={name} label={S.tabs[name === 'work' ? 'projects' : name]} ar={ui.at('ar').at('nav').at(name)} en={ui.at('en').at('nav').at(name)} />
        ))}
      </Group>
      <Group title={f.buttons}>
        <Texts root={ui} items={['langSwitch', 'theme', 'menu', 'top', 'scroll', 'skip', 'pause', 'play', 'home', 'notFound', 'loading'].map((name) => [name, f[name]])} />
      </Group>
    </>
  )
}
