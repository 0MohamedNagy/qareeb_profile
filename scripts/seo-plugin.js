// Build step: puts the head of index.html in step with src/content/portfolio.js, then writes
//   projects/index.html and projects/<slug>/index.html   (so a shared link previews as that page)
//   app.html                                             (the app alone, for project pages added later)
//   sitemap.xml
// Every file is the same single-page app; only the head differs.
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { listProjects } from '../src/lib/projects.js'
import { PORTRAIT, SHARE_IMAGE, SITE, pageMeta } from './meta.js'

const LANG = 'ar' // the language of the HTML before JavaScript runs

const escape = (text) => String(text ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

const block = (name, body) => `<!--${name}-->${body}<!--/${name}-->`
const fill = (html, name, body) => {
  const pattern = new RegExp(`<!--${name}-->[\\s\\S]*?<!--/${name}-->`)
  if (!pattern.test(html)) throw new Error(`index.html has no <!--${name}--> block`)
  return html.replace(pattern, () => block(name, body))
}

function head(content, meta) {
  const { name } = content.profile
  const tag = (attr, key, value) => `<meta ${attr}="${key}" content="${escape(value)}" />`
  const own = meta.image !== SITE + SHARE_IMAGE && !meta.image.startsWith(SITE)
  return [
    `<title>${escape(meta.title)}</title>`,
    tag('name', 'description', meta.description),
    tag('name', 'author', name.en),
    meta.url && `<link rel="canonical" href="${escape(meta.url)}" />`,
    tag('property', 'og:type', 'website'),
    tag('property', 'og:site_name', `${name.ar} | ${name.en}`),
    tag('property', 'og:locale', 'ar_EG'),
    tag('property', 'og:locale:alternate', 'en_US'),
    tag('property', 'og:title', meta.title),
    tag('property', 'og:description', meta.description),
    meta.url && tag('property', 'og:url', meta.url),
    tag('property', 'og:image', meta.image),
    // The size is known only for the pictures that ship with the site.
    !own && tag('property', 'og:image:width', 1200),
    !own && tag('property', 'og:image:height', 630),
    tag('property', 'og:image:alt', meta.imageAlt),
    tag('name', 'twitter:card', 'summary_large_image'),
  ].filter(Boolean).map((line) => `\n    ${line}`).join('') + '\n    '
}

function contactLinks({ profile }) {
  const link = (href, text) => `<br /><a href="${escape(href)}" dir="ltr">${escape(text)}</a>`
  return [
    profile.email && link(`mailto:${profile.email}`, profile.email),
    /^https?:\/\//i.test(profile.linkedin ?? '') && link(profile.linkedin, 'LinkedIn'),
  ].filter(Boolean).join('')
}

// Arabic fonts are preloaded by prefs.js, only for visitors reading Arabic.
function arabicFontsToPrefs(html) {
  const fonts = []
  const rest = html.replace(/[ \t]*<link rel="preload" as="font"[^>]*href="([^"]*-arabic-(?:wght|\d{3})-[^"]*)"[^>]*>\n?/g, (all, href) => {
    fonts.push(href)
    return ''
  })
  const script = '<script src="/prefs.js"></script>'
  if (!fonts.length || !rest.includes(script)) throw new Error('index.html: the Arabic font preloads or prefs.js are missing')
  return rest.replace(script, () => `<script src="/prefs.js" data-arabic-fonts="${fonts.join(' ')}"></script>`)
}

export default function seo() {
  let root = process.cwd()
  let outDir = 'dist'
  const load = async () => {
    const file = join(root, 'src/content/portfolio.js')
    return import(`${pathToFileURL(file).href}?at=${statSync(file).mtimeMs}`)
  }
  return {
    name: 'portfolio-seo',
    configResolved(config) {
      root = config.root
      outDir = resolve(config.root, config.build.outDir)
    },
    transformIndexHtml: {
      order: 'post',
      async handler(source) {
        const content = await load()
        const { profile } = content
        let html = fill(source, 'seo', head(content, pageMeta(content, LANG, 'home')))
        html = fill(html, 'noscript-name', `${escape(profile.name.ar)} · <span lang="en" dir="ltr">${escape(profile.name.en)}</span>`)
        html = fill(html, 'noscript-contact', contactLinks(content))
        html = fill(html, 'portrait', profile.photo === PORTRAIT.src
          ? `<link rel="preload" as="image" type="image/webp" href="${PORTRAIT.src}" imagesrcset="${PORTRAIT.srcSet}" imagesizes="${PORTRAIT.sizes}" fetchpriority="high" />`
          : '')
        html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (all, open, json, close) => {
          const person = { ...JSON.parse(json), name: profile.name.en, alternateName: profile.name.ar, jobTitle: profile.title.en }
          return open + JSON.stringify(person).replace(/</g, '\\u003c') + close
        })
        return html
      },
    },
    async writeBundle() {
      const content = await load()
      // Asset names are final only now.
      const home = arabicFontsToPrefs(readFileSync(join(outDir, 'index.html'), 'utf8'))
      writeFileSync(join(outDir, 'index.html'), home)
      const write = (path, text) => {
        mkdirSync(dirname(join(outDir, path)), { recursive: true })
        writeFileSync(join(outDir, path), text)
      }
      const page = (meta) => {
        // Only a picture that is really in the build is advertised.
        const local = meta.image.startsWith(`${SITE}/`) && meta.image.slice(SITE.length)
        const image = local && !existsSync(join(outDir, local)) ? SITE + SHARE_IMAGE : meta.image
        return fill(fill(home, 'seo', head(content, { ...meta, image })), 'portrait', '')
      }
      const urls = [`${SITE}/`]
      const list = pageMeta(content, LANG, 'projects')
      write('projects/index.html', page(list))
      urls.push(list.url)
      for (const project of listProjects(content)) {
        const meta = pageMeta(content, LANG, 'project', project)
        write(`projects/${project.slug}/index.html`, page(meta))
        urls.push(meta.url)
      }
      write('app.html', page({ ...pageMeta(content, LANG, 'home'), url: '' }))
      write('sitemap.xml', [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls.map((url) => `  <url><loc>${escape(url)}</loc></url>`),
        '</urlset>',
        '',
      ].join('\n'))
    },
  }
}
