// Components read all site content through useContent(). The default is portfolio.js; wrap the app
// in <ContentContext value={...}> (same shape) to supply remote data instead.
import { createContext, useContext } from 'react'
import * as portfolio from './portfolio.js'

export const defaultContent = { ...portfolio }

export const ContentContext = createContext(defaultContent)

export const useContent = () => useContext(ContentContext)
