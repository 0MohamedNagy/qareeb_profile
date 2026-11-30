import { lazy, Suspense } from 'react'
import Root from './Root.jsx'

// The dashboard is a separate download that visitors never request.
const Admin = lazy(() => import('./admin/Admin.jsx'))

export default function Entry() {
  if (!/^\/admin(\/|$)/.test(window.location.pathname)) return <Root />
  return (
    <Suspense fallback={null}>
      <Admin />
    </Suspense>
  )
}
