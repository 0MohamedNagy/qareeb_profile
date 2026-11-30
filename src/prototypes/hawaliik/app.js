import { createContext, useContext } from 'react'

/** The demo's shared state and actions. */
export const App = createContext(null)
export const useApp = () => useContext(App)
