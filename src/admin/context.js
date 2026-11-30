import { createContext } from 'react'

/** uploading: number of uploads running. upload(file) tracks one. confirm(copy) resolves to a boolean. */
export const AdminContext = createContext(null)
