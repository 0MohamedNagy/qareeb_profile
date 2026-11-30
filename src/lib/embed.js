// Live demos that may run inside a project page. Each origin also has to be listed in the
// `frame-src` rule of vercel.json.
const ALLOWED = ['https://amanx-executive.web.app']

export function embedUrl(value) {
  try {
    return ALLOWED.includes(new URL(value).origin) ? value : ''
  } catch {
    return ''
  }
}
