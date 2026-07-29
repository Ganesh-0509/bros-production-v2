import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation, Link } from 'react-router-dom'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Marketing', href: '#marketing' },
  { label: 'Production', href: '#production' },
  { label: 'Careers', href: '/careers', isRoute: true },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const isHomePage = location.pathname === '/'
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return localStorage.getItem('theme') || 'dark'
  })

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (theme === 'light') {
      document.documentElement.classList.add('theme-light')
    } else {
      document.documentElement.classList.remove('theme-light')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    
    // Only scroll to hash if on home page
    if (location.pathname === '/') {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-cinema-black/95 backdrop-blur-md border-b border-cinema-border'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            {isHomePage ? (
              <a
                href="#"
                onClick={(e) => handleNavClick(e, '#hero')}
                className="flex items-center gap-2 group"
              >
                <span className="font-accent text-[24px] text-cinema-cream tracking-wider group-hover:text-cinema-gold transition-colors duration-300">
                  BROS
                </span>
                <div className="w-px h-5 bg-cinema-gold/50" />
                <span className="font-mono text-[22px] text-cinema-muted tracking-cinematic uppercase">
                  Companies
                </span>
              </a>
            ) : (
              <Link
                to="/"
                className="flex items-center gap-2 group"
              >
                <span className="font-accent text-[24px] text-cinema-cream tracking-wider group-hover:text-cinema-gold transition-colors duration-300">
                  BROS
                </span>
                <div className="w-px h-5 bg-cinema-gold/50" />
                <span className="font-mono text-[22px] text-cinema-muted tracking-cinematic uppercase">
                  Companies
                </span>
              </Link>
            )}

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-4">
              {isHomePage ? (
                <>
                  {NAV_LINKS.map((link) => (
                    link.isRoute ? (
                      <Link
                        key={link.href}
                        to={link.href}
                        className="font-mono text-[16px] tracking-cinematic uppercase text-cinema-muted hover:text-cinema-gold transition-colors duration-300 relative group"
                      >
                        {link.label}
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-cinema-gold group-hover:w-full transition-all duration-300" />
                      </Link>
                    ) : (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        className="font-mono text-[16px] tracking-cinematic uppercase text-cinema-muted hover:text-cinema-gold transition-colors duration-300 relative group"
                      >
                        {link.label}
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-cinema-gold group-hover:w-full transition-all duration-300" />
                      </a>
                    )
                  ))}
                  <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, '#contact')}
                    className="cinema-btn text-xs py-2 px-5"
                  >
                    Work With Us
                  </a>
                </>
              ) : (
                <Link
                  to="/"
                  className="flex items-center gap-2 font-mono text-[14px] tracking-cinematic uppercase text-cinema-muted hover:text-cinema-gold transition-colors duration-300 relative group border border-cinema-border px-4 py-2 hover:border-cinema-gold/40"
                >
                  <span className="text-cinema-gold">←</span>
                  <span>Back to Home</span>
                </Link>
              )}

              {/* Theme Toggle */}
              <button
                onClick={() => setTheme(prev => (prev === 'light' ? 'dark' : 'light'))}
                className="flex items-center justify-center w-10 h-10 rounded-md border border-cinema-border text-cinema-cream hover:bg-cinema-card/50 transition-colors duration-300"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 text-cinema-gold">
                    <circle cx="12" cy="12" r="4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 text-cinema-cream">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span className={`block w-6 h-px bg-cinema-cream transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-4 h-px bg-cinema-gold transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-px bg-cinema-cream transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-cinema-black/98 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {isHomePage ? (
              <>
                {NAV_LINKS.map((link, i) => (
                  link.isRoute ? (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <Link
                        to={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="font-display text-4xl font-light text-cinema-cream hover:text-cinema-gold transition-colors duration-300"
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ) : (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="font-display text-4xl font-light text-cinema-cream hover:text-cinema-gold transition-colors duration-300"
                    >
                      {link.label}
                    </motion.a>
                  )
                ))}
                <motion.a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: NAV_LINKS.length * 0.08 }}
                  className="cinema-btn mt-4"
                >
                  Work With Us
                </motion.a>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
              >
                <Link
                  to="/"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 font-display text-4xl font-light text-cinema-cream hover:text-cinema-gold transition-colors duration-300"
                >
                  <span className="text-cinema-gold">←</span>
                  Back to Home
                </Link>
              </motion.div>
            )}
            {/* Mobile theme toggle */}
            <div className="flex items-center gap-3 mt-6">
              <button
                onClick={() => setTheme(prev => (prev === 'light' ? 'dark' : 'light'))}
                className="flex items-center justify-center w-10 h-10 rounded-md border border-cinema-border text-cinema-cream hover:bg-cinema-card/50 transition-colors duration-300"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 text-cinema-gold">
                    <circle cx="12" cy="12" r="4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 text-cinema-cream">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
