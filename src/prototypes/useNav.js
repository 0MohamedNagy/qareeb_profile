import { useState } from 'react'

/** Tabs plus one level of "opened" screen, with the direction of travel for the transition. */
export function useNav(first) {
  const [at, setAt] = useState({ tab: first, detail: null, move: 'none' })
  return {
    ...at,
    go: (tab) => setAt({ tab, detail: null, move: 'tab' }),
    open: (detail) => setAt((old) => ({ ...old, detail, move: 'push' })),
    back: () => setAt((old) => ({ ...old, detail: null, move: 'pop' })),
  }
}
