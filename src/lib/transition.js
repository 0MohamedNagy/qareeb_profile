import { reduced } from './motion.js'

/**
 * Runs `change` as a view transition in which `picture` becomes the case page's stage (named in
 * work.css under :root.vt). Without a picture, support or motion it just runs the change.
 */
export function openWith(picture, change) {
  if (!picture || !document.startViewTransition || reduced()) return change()
  const root = document.documentElement
  picture.style.viewTransitionName = 'project'
  const done = () => {
    picture.style.viewTransitionName = ''
    root.classList.remove('vt')
  }
  const transition = document.startViewTransition(() => {
    // The old picture has been captured; only the new one may carry the name now.
    picture.style.viewTransitionName = ''
    root.classList.add('vt')
    change()
  })
  transition.ready.catch(() => {}) // a skipped transition still runs the change
  transition.finished.then(done, done)
}
