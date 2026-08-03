import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation, Link } from 'react-router-dom'
import { FaSun, FaMoon, FaBars, FaXmark } from 'react-icons/fa6'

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
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-3 px-4 md:px-8"
      >
        <div
          className={`mx-auto transition-all duration-500 ${
            scrolled
              ? 'max-w-4xl bg-studio-card/85 backdrop-blur-xl border border-white/10 shadow-2xl rounded-full px-6 py-2.5'
              : 'max-w-7xl bg-transparent px-2 py-2'
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            {isHomePage ? (
              <a
                href="#"
                onClick={(e) => handleNavClick(e, '#hero')}
                className="flex items-center gap-2.5 group cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-studio-emerald to-studio-emerald-dark flex items-center justify-center font-display font-extrabold text-studio-black text-sm shadow-md group-hover:scale-105 transition-transform duration-300">
                  B
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-xl font-extrabold text-studio-cream tracking-tight group-hover:text-studio-emerald transition-colors duration-300">
                    BROS
                  </span>
                  <span className="font-mono text-[11px] text-studio-muted tracking-widest uppercase">
                    Group
                  </span>
                </div>
              </a>
            ) : (
              <Link
                to="/"
                className="flex items-center gap-2.5 group"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-studio-emerald to-studio-emerald-dark flex items-center justify-center font-display font-extrabold text-studio-black text-sm shadow-md group-hover:scale-105 transition-transform duration-300">
                  B
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-xl font-extrabold text-studio-cream tracking-tight group-hover:text-studio-emerald transition-colors duration-300">
                    BROS
                  </span>
                  <span className="font-mono text-[11px] text-studio-muted tracking-widest uppercase">
                    Group
                  </span>
                </div>
              </Link>
            )}

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {isHomePage ? (
                <>
                  {NAV_LINKS.map((link) => (
                    link.isRoute ? (
                      <Link
                        key={link.href}
                        to={link.href}
                        className="font-body text-[13px] font-medium text-studio-muted hover:text-studio-cream transition-colors duration-300 relative group"
                      >
                        {link.label}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-studio-emerald group-hover:w-full transition-all duration-300 rounded-full" />
                      </Link>
                    ) : (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        className="font-body text-[13px] font-medium text-studio-muted hover:text-studio-cream transition-colors duration-300 relative group"
                      >
                        {link.label}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-studio-emerald group-hover:w-full transition-all duration-300 rounded-full" />
                      </a>
                    )
                  ))}
                  <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, '#contact')}
                    className="cinema-btn text-[11px] py-2 px-5 rounded-full"
                  >
                    Start Project
                  </a>
                </>
              ) : (
                <Link
                  to="/"
                  className="flex items-center gap-2 font-mono text-xs tracking-wider uppercase text-studio-muted hover:text-studio-emerald transition-colors duration-300 border border-white/10 rounded-full px-4 py-2"
                >
                  <span className="text-studio-emerald">←</span>
                  <span>Back to Home</span>
                </Link>
              )}

              {/* Theme Toggle Button */}
              <button
                onClick={() => setTheme(prev => (prev === 'light' ? 'dark' : 'light'))}
                className="w-9 h-9 rounded-full border border-white/10 bg-studio-card/60 flex items-center justify-center text-studio-cream hover:border-studio-emerald/50 hover:text-studio-emerald transition-all duration-300"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <FaSun size={14} className="text-amber-500" /> : <FaMoon size={14} className="text-studio-emerald" />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-studio-card/60 text-studio-cream"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <FaXmark size={16} /> : <FaBars size={16} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-studio-black/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 md:hidden px-6 text-center"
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
                        className="font-display text-3xl font-bold text-studio-cream hover:text-studio-emerald transition-colors duration-300"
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
                      className="font-display text-3xl font-bold text-studio-cream hover:text-studio-emerald transition-colors duration-300"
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
                  className="cinema-btn-solid mt-4"
                >
                  Start A Project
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
                  className="flex items-center gap-3 font-display text-3xl font-bold text-studio-cream hover:text-studio-emerald transition-colors duration-300"
                >
                  <span className="text-studio-emerald">←</span>
                  Back to Home
                </Link>
              </motion.div>
            )}

            <div className="flex items-center gap-4 mt-6">
              <button
                onClick={() => setTheme(prev => (prev === 'light' ? 'dark' : 'light'))}
                className="w-10 h-10 rounded-full border border-white/10 bg-studio-card/80 flex items-center justify-center text-studio-cream"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <FaSun size={16} className="text-amber-500" /> : <FaMoon size={16} className="text-studio-emerald" />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
