import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    // 1. If hash exists (e.g. #contact, #about, #services, #marketing, #production)
    if (hash) {
      const targetId = hash.replace('#', '')
      const element = document.getElementById(targetId)
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 100)
        return
      }
    }

    // 2. If pathname corresponds to a section (e.g. /contact, /about, /services, /marketing)
    const sectionRoutes = ['contact', 'about', 'services', 'marketing', 'production']
    const routeSection = pathname.replace('/', '')
    if (sectionRoutes.includes(routeSection)) {
      const element = document.getElementById(routeSection)
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 100)
        return
      }
    }

    // 3. Otherwise scroll to top for subpages
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}
