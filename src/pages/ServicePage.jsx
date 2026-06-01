import { useParams } from 'react-router-dom'
import Contact from '../components/sections/Contact'
import { motion } from 'framer-motion'
import { staggerContainer, fadeUpVariant } from '../hooks/useReveal'

const TITLE_MAP = {
  'bros-production': 'Bros Production',
  'bros-digital-marketing': 'Bros Digital Marketing',
  'bros-clothings': 'Bros Clothings',
  'bros-printos': 'Bros Printos',
}

export default function ServicePage() {
  const { slug } = useParams()
  const title = TITLE_MAP[slug] || 'Our Service'

  return (
    <main>
      <section className="relative bg-cinema-black py-24 lg:py-36 overflow-hidden">
        <div className="noise-overlay" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="mb-16 text-center"
          >
            <motion.div variants={fadeUpVariant} className="flex items-center justify-center gap-3 mb-5">
              <div className="gold-line" />
              <span className="section-label">{title}</span>
              <div className="gold-line" />
            </motion.div>
            <motion.h2 variants={fadeUpVariant} className="section-title mb-4">
              {title}
            </motion.h2>
            <motion.p variants={fadeUpVariant} className="text-cinema-muted text-base leading-relaxed max-w-xl mx-auto">
              A focused showcase of our work in {title}. Explore selected projects and reach out to collaborate.
            </motion.p>
          </motion.div>

          {/* Placeholder for works - keep simple per brief */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-cinema-card border border-cinema-border p-6">Work 1</div>
            <div className="bg-cinema-card border border-cinema-border p-6">Work 2</div>
            <div className="bg-cinema-card border border-cinema-border p-6">Work 3</div>
          </div>
        </div>
      </section>

      {/* Reuse existing Contact section */}
      <Contact />
    </main>
  )
}
