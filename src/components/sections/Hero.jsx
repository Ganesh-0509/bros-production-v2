import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FaPlay } from 'react-icons/fa'

const MARQUEE_TEXT = 'PRODUCTION · STORYTELLING · DIGITAL MARKETING · BRAND IDENTITY · SHORT FILMS · AD FILMS · DESIGN · '

export default function Hero({ data }) {
  const videoRef = useRef(null)
  const [videoLoaded, setVideoLoaded] = useState(false)

  const headline = data?.headline || 'Stories That Stay\nBrand That Speaks'
  const tagline = data?.tagline || 'A premium production & digital marketing agency crafting powerful brand experiences.'

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.onloadeddata = () => setVideoLoaded(true)
    }
  }, [])

  const scrollToWork = () => {
    document.querySelector('#production')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative min-h-screen flex flex-col overflow-hidden bg-cinema-black">
      {/* Film Grain Overlay */}
      <div className="noise-overlay" />

      {/* Background: cinematic gradient with cross-pattern */}
      <div className="absolute inset-0 z-0">
        {/* Radial vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#1a1408_0%,_#080808_70%)]" />
        
        {/* Diagonal accent lines */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 40px,
              rgba(200,169,110,0.8) 40px,
              rgba(200,169,110,0.8) 41px
            )`,
          }}
        />

        {/* Horizontal scan lines */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 3px,
              rgba(255,255,255,0.3) 3px,
              rgba(255,255,255,0.3) 4px
            )`,
          }}
        />

        {/* Center golden glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, rgba(200,169,110,0.4) 0%, transparent 70%)' }}
        />
      </div>

      {/* Corner film frame accents */}
      {['top-8 left-8', 'top-8 right-8', 'bottom-24 left-8', 'bottom-24 right-8'].map((pos, i) => (
        <div key={i} className={`absolute ${pos} w-8 h-8 z-10 opacity-40`}
          style={{
            borderTop: i < 2 ? '1px solid #c8a96e' : 'none',
            borderBottom: i >= 2 ? '1px solid #c8a96e' : 'none',
            borderLeft: i % 2 === 0 ? '1px solid #c8a96e' : 'none',
            borderRight: i % 2 !== 0 ? '1px solid #c8a96e' : 'none',
          }}
        />
      ))}

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-6 text-center pt-24 pb-16">
        
        {/* Pre-label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="gold-line" />
          <span className="section-label">Bro's Productions Group</span>
          <div className="gold-line" />
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-display font-light leading-[0.95] mb-8"
          style={{ fontSize: 'clamp(3.5rem, 10vw, 8rem)' }}
        >
          {headline.split('\n').map((line, i) => (
            <span key={i} className="block">
              {i === 1 ? (
                <span className="text-gradient-gold italic">{line}</span>
              ) : (
                <span className="text-cinema-cream">{line}</span>
              )}
            </span>
          ))}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="text-cinema-muted text-base md:text-lg font-body max-w-xl leading-relaxed mb-12"
        >
          {tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <button onClick={scrollToWork} className="cinema-btn-solid">
            <FaPlay size={10} />
            View Our Work
          </button>
          <button onClick={scrollToContact} className="cinema-btn">
            Start A Project
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] text-cinema-muted tracking-ultra uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-px h-8 bg-gradient-to-b from-cinema-gold to-transparent"
          />
        </motion.div>
      </div>

      {/* Marquee Strip */}
      <div className="relative z-10 border-t border-cinema-border/30 overflow-hidden">
        <div
          className="flex whitespace-nowrap py-3"
          style={{ animation: 'marquee 30s linear infinite' }}
        >
          {[...Array(4)].map((_, i) => (
            <span key={i} className="font-mono text-[10px] text-cinema-gold/40 tracking-ultra uppercase mx-0">
              {MARQUEE_TEXT}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
