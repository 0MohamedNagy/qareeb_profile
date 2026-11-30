// One animation-frame loop for everything that moves on its own. It stops when nothing is
// listening and while the tab is hidden.
const jobs = new Set()
let frame = 0

function loop(time) {
  frame = 0
  // A job that returns false is finished.
  for (const job of jobs) if (job(time) === false) jobs.delete(job)
  run()
}

function run() {
  if (!frame && jobs.size && !document.hidden) frame = requestAnimationFrame(loop)
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return run()
    cancelAnimationFrame(frame)
    frame = 0
  })
}

/** Calls job(time) every frame until it returns false or the returned function is called. */
export function everyFrame(job) {
  jobs.add(job)
  run()
  return () => {
    jobs.delete(job)
    if (jobs.size) return
    cancelAnimationFrame(frame)
    frame = 0
  }
}
