// What the pages need to know about a project, whatever was typed in the dashboard.
const slugify = (text) => String(text ?? '').toLowerCase().normalize('NFKD')
  .replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9ء-ي]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, 60)

export const DEFAULT_ACCENT = '#2442d6'

export const accentOf = (value) => (/^#[0-9a-f]{6}$/i.test(value ?? '') ? value : DEFAULT_ACCENT)

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** White or navy, whichever reads better on the accent. */
export function onAccent(hex) {
  const l = luminance(accentOf(hex))
  return 1.05 / (l + 0.05) >= (l + 0.05) / 0.059 ? '#ffffff' : '#0a1230'
}

/** The projects to show, each with a unique `slug` and its position `number`. */
export function listProjects({ projects, projectsText }) {
  const used = new Set()
  return projects
    .filter((project) => projectsText.showSamples !== false || !(project.builtin && project.concept))
    .filter((project) => project.ar?.title || project.en?.title)
    .map((project, index) => {
      let slug = slugify(project.slug) || slugify(project.en?.title) || slugify(project.id) || 'project'
      while (used.has(slug)) slug = `${slug}-${index + 1}`
      used.add(slug)
      return { ...project, slug, number: String(index + 1).padStart(2, '0') }
    })
}

/** A field in the visitor's language, falling back to the other one so nothing shows up blank. */
export const textOf = (project, lang, field) =>
  project[lang]?.[field] || project[lang === 'ar' ? 'en' : 'ar']?.[field] || ''

/** Same category first, then whatever follows in the list. */
export function related(list, project, count = 3) {
  const at = list.findIndex((item) => item.slug === project.slug)
  const rest = [...list.slice(at + 1), ...list.slice(0, at)]
  const same = (item) => item.en?.category && item.en.category === project.en?.category
  return [...rest.filter(same), ...rest.filter((item) => !same(item))].slice(0, count)
}

/** CSS variables carrying a project's colour. */
export const accentStyle = (project) => ({ '--hue': accentOf(project.accent), '--on-hue': onAccent(project.accent) })
