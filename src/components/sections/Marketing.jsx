import { useState } from 'react'
import { motion } from 'framer-motion'
import { staggerContainer, fadeUpVariant, scaleUpVariant } from '../../hooks/useReveal'

const SERVICE_ICONS = {
  'Brand Identity': '◈',
  'Social Media Management': '◎',
  'Video Production': '▶',
  'Digital Marketing': '◆',
  'Event Promotion': '◉',
  'Poster & Graphic Design': '▣',
}

export default function Marketing({ services, results, testimonials }) {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const displayServices = services || [
    { _id: '1', title: 'Brand Identity', icon: '◈', description: 'Logo design, visual identity systems, brand guidelines — everything that makes your brand unforgettable.' },
    { _id: '2', title: 'Social Media Management', icon: '◎', description: 'Strategic content creation, scheduling, and community management across all major platforms.' },
    { _id: '3', title: 'Video Production', icon: '▶', description: 'From concept to final cut — ads, reels, corporate films, and cinematic short films.' },
    { _id: '4', title: 'Digital Marketing', icon: '◆', description: 'Data-driven paid campaigns, SEO, and growth strategies that deliver measurable ROI.' },
    { _id: '5', title: 'Event Promotion', icon: '◉', description: 'Full-scale event marketing, coverage, and digital amplification for maximum reach.' },
    { _id: '6', title: 'Poster & Graphic Design', icon: '▣', description: 'Print and digital design that captures attention and communicates your message.' },
  ]

  const displayResults = results || [
    { metric: '3×', label: 'Average Engagement Increase' },
    { metric: '85%', label: 'Client Retention Rate' },
    { metric: '200%', label: 'Avg. ROI on Ad Campaigns' },
    { metric: '50+', label: 'Brands Transformed' },
  ]

  const displayTestimonials = testimonials || [
    { _id: 't1', name: 'Arjun Mehta', role: 'Founder', company: 'Spark Retail Co.', quote: 'Bros Productions completely transformed our brand. The team understood our vision from day one and delivered something truly cinematic.', rating: 5 },
    { _id: 't2', name: 'Priya Krishnan', role: 'Marketing Head', company: 'NovaTech Solutions', quote: 'The social media strategy they built for us tripled our engagement in just two months. Exceptional creativity and professionalism.', rating: 5 },
    { _id: 't3', name: 'Santhosh Raj', role: 'Director', company: 'Chennai Tales', quote: 'Working with Bros Productions on our short film was seamless. Their production quality rivals what you see in feature films.', rating: 5 },
  ]

  const t = displayTestimonials[activeTestimonial]

  return (
    <section id="marketing" className="relative bg-cinema-dark py-24 lg:py-36 overflow-hidden">
      <div className="noise-overlay" />

      {/* BG Accent */}
      <div className="absolute left-0 bottom-0 w-1/2 h-1/2 opacity-5"
        style={{ background: 'radial-gradient(ellipse at left bottom, rgba(200,169,110,0.6) 0%, transparent 60%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mb-20"
        >
          <motion.div variants={fadeUpVariant} className="flex items-center gap-3 mb-5">
            <div className="gold-line" />
            <span className="section-label">Digital Marketing</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <motion.h2 variants={fadeUpVariant} className="section-title">
              We Make Brands{' '}
              <em className="text-gradient-gold not-italic">Impossible</em>{' '}
              to Ignore
            </motion.h2>
            <motion.p variants={fadeUpVariant} className="text-cinema-muted text-base leading-relaxed self-end lg:text-lg">
              From social media to full-scale campaigns, we build data-driven strategies wrapped in premium creative execution that turns audiences into loyal communities.
            </motion.p>
          </div>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-cinema-border mb-20"
        >
          {displayServices.map((service) => (
            <motion.div
              key={service._id}
              variants={scaleUpVariant}
              className="bg-cinema-dark p-8 group hover:bg-cinema-card transition-colors duration-300 cursor-default"
            >
              <div className="text-2xl text-cinema-gold mb-5 group-hover:scale-110 transition-transform duration-300">
                {service.icon || SERVICE_ICONS[service.title] || '◆'}
              </div>
              <h3 className="font-display text-xl text-cinema-cream mb-3 font-light">
                {service.title}
              </h3>
              <p className="text-cinema-muted text-sm leading-relaxed">
                {service.description}
              </p>
              <div className="mt-6 w-0 h-px bg-cinema-gold group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>

        {/* Results Section */}
        <div className="mb-24">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-10"
          >
            <motion.div variants={fadeUpVariant} className="flex items-center gap-3">
              <div className="gold-line" />
              <span className="section-label">Results That Speak</span>
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {displayResults.map((item, i) => (
              <motion.div
                key={i}
                variants={scaleUpVariant}
                className="relative p-8 border border-cinema-border hover:border-cinema-gold/50 transition-colors duration-300 text-center group"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-cinema-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <p className="font-display text-4xl md:text-5xl text-gradient-gold font-light mb-3">
                  {item.metric}
                </p>
                <p className="font-mono text-[11px] text-cinema-muted tracking-cinematic uppercase leading-relaxed">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Testimonials */}
        <div>
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-10"
          >
            <div className="gold-line" />
            <span className="section-label">Client Reviews</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-cinema-border"
          >
            {/* Quote Panel */}
            <div className="lg:col-span-2 bg-cinema-card p-10 lg:p-14 relative">
              {/* Large quotemark */}
              <span className="absolute top-6 left-8 font-display text-8xl text-cinema-gold/10 leading-none select-none">
                "
              </span>
              <div className="relative">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating || 5)].map((_, i) => (
                    <span key={i} className="text-cinema-gold text-sm">★</span>
                  ))}
                </div>
                <motion.p
                  key={t._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="font-display text-2xl md:text-3xl text-cinema-cream font-light italic leading-relaxed mb-8"
                >
                  "{t.quote}"
                </motion.p>
                <div>
                  <p className="text-cinema-cream font-medium">{t.name}</p>
                  <p className="font-mono text-[11px] text-cinema-gold tracking-cinematic">
                    {t.role} — {t.company}
                  </p>
                </div>
              </div>
            </div>

            {/* Selector Panel */}
            <div className="bg-cinema-dark flex flex-col">
              {displayTestimonials.map((testimonial, i) => (
                <button
                  key={testimonial._id}
                  onClick={() => setActiveTestimonial(i)}
                  className={`flex-1 p-6 text-left border-b border-cinema-border last:border-b-0 transition-all duration-300 ${
                    i === activeTestimonial
                      ? 'bg-cinema-card border-l-2 border-l-cinema-gold'
                      : 'hover:bg-cinema-card/50'
                  }`}
                >
                  <p className={`font-medium text-sm mb-1 transition-colors duration-300 ${
                    i === activeTestimonial ? 'text-cinema-cream' : 'text-cinema-muted'
                  }`}>
                    {testimonial.name}
                  </p>
                  <p className="font-mono text-[10px] text-cinema-gold/60 tracking-cinematic uppercase">
                    {testimonial.company}
                  </p>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
