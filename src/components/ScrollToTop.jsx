import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname } = useLocation()
  const prevPathname = useRef(pathname)

  useEffect(() => {
    // Only scroll to top when navigating TO a sub-page (away from home).
    // When returning to '/', let the browser restore the scroll position.
    if (pathname !== '/') {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    prevPathname.current = pathname
  }, [pathname])

  return null
}
