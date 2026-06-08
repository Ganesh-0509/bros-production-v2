import { motion } from 'framer-motion'
import { FaInstagram, FaYoutube, FaWhatsapp, FaLinkedin } from 'react-icons/fa'
import { useLocation } from 'react-router-dom'

const SOCIAL_LINKS = [
  { Icon: FaInstagram, href: 'https://www.instagram.com/_bros_production', label: 'Instagram' },
  { Icon: FaYoutube, href: 'https://www.youtube.com/@brosproductionn', label: 'YouTube' },
  { Icon: FaWhatsapp, href: 'https://wa.me/919962947115', label: 'WhatsApp' },
  { Icon: FaLinkedin, href: 'https://www.linkedin.com/in/bros-production-310aa93b3?utm_source=share_via&utm_content=profile&utm_medium=member_android', label: 'LinkedIn' },
]

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Marketing', href: '#marketing' },
  { label: 'Production', href: '#production' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const location = useLocation()

  const handleNavClick = (e, href) => {
    e.preventDefault()
    
    // Only scroll to hash if on home page
    if (location.pathname === '/') {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-cinema-black border-t border-cinema-border">
      {/* Top Strip */}
      <div className="border-b border-cinema-border/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="font-accent text-3xl text-cinema-cream">BROS</span>
                <div className="w-px h-6 bg-cinema-gold/50" />
                <span className="font-mono text-[16px] text-cinema-muted tracking-cinematic uppercase">Companies</span>
              </div>
              <p className="text-cinema-muted text-sm leading-relaxed max-w-xs">
                A premium Digital marketing, Clothings, Printing and Production agency. Connecting your vision to reality.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <p className="section-label mb-4">Navigate</p>
              <div className="flex flex-col gap-2">
                {FOOTER_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-cinema-muted hover:text-cinema-gold transition-colors duration-200 text-sm font-body"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <p className="section-label mb-4">Get In Touch</p>
              <div className="flex flex-col gap-2 text-cinema-muted text-sm">
                <a href="tel:+919962947115" className="hover:text-cinema-gold transition-colors duration-200">
                  +91 99629 47115
                </a>
                <a href="mailto:brosproductionn@gmail.com" className="hover:text-cinema-gold transition-colors duration-200">
                  brosproductionn@gmail.com
                </a>
                <p className="mt-1">Chennai, Tamil Nadu, India</p>
              </div>
              <div className="flex gap-4 mt-5">
                {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 flex items-center justify-center border border-cinema-border text-cinema-muted hover:text-cinema-gold hover:border-cinema-gold transition-all duration-300"
                  >
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-[11px] text-cinema-border tracking-wider">
          © {new Date().getFullYear()} BROS PRODUCTIONS — ALL RIGHTS RESERVED
        </p>
        <p className="font-mono text-[11px] text-cinema-border tracking-wider">
          CRAFTED WITH PASSION
        </p>
      </div>
    </footer>
  )
}

// testing the code after the worng push
