import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaWhatsapp, FaInstagram, FaYoutube, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'
import { staggerContainer, fadeUpVariant } from '../../hooks/useReveal'

const WHATSAPP_NUMBER = import.meta.env // Replace with actual number
const WHATSAPP_MESSAGE = 'Hello Bros Productions! I would like to discuss a project with you.'

const SOCIAL_LINKS = [
  { Icon: FaInstagram, href: 'https://instagram.com/brosproductions', label: 'Instagram', color: 'hover:text-pink-400' },
  { Icon: FaYoutube, href: 'https://youtube.com/@brosproductions', label: 'YouTube', color: 'hover:text-red-500' },
  { Icon: FaWhatsapp, href: `https://wa.me/${WHATSAPP_NUMBER}`, label: 'WhatsApp', color: 'hover:text-green-400' },
  { Icon: FaLinkedin, href: 'https://linkedin.com/company/brosproductions', label: 'LinkedIn', color: 'hover:text-blue-400' },
]

const SERVICE_OPTIONS = [
  'Brand Identity',
  'Social Media Management',
  'Video Production',
  'Digital Marketing',
  'Short Film Production',
  'Event Promotion',
  'Poster & Graphic Design',
  'Other',
]

const BUDGET_OPTIONS = [
  'Under ₹10,000',
  '₹10,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000 – ₹5,00,000',
  '₹5,00,000+',
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    message: '',
  })
  const [status, setStatus] = useState(null) // null | 'sending' | 'success' | 'error'

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleWhatsApp = () => {
    const msg = form.message
      ? `Hello Bros Productions!%0A%0AName: ${form.name}%0AService: ${form.service}%0AMessage: ${form.message}`
      : encodeURIComponent(WHATSAPP_MESSAGE)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    // Simulate form submission (replace with actual API call or EmailJS)
    await new Promise(r => setTimeout(r, 1500))
    setStatus('success')
    setForm({ name: '', email: '', phone: '', service: '', budget: '', message: '' })
    setTimeout(() => setStatus(null), 4000)
  }

  return (
    <section id="contact" className="relative bg-cinema-dark py-24 lg:py-36 overflow-hidden">
      <div className="noise-overlay" />

      {/* BG Accent */}
      <div className="absolute inset-0 opacity-5"
        style={{ background: 'radial-gradient(ellipse at center bottom, rgba(200,169,110,0.6) 0%, transparent 60%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mb-16 text-center"
        >
          <motion.div variants={fadeUpVariant} className="flex items-center justify-center gap-3 mb-5">
            <div className="gold-line" />
            <span className="section-label">Contact</span>
            <div className="gold-line" />
          </motion.div>
          <motion.h2 variants={fadeUpVariant} className="section-title mb-4">
            Let's Create{' '}
            <em className="text-gradient-gold not-italic">Something</em>{' '}
            Together
          </motion.h2>
          <motion.p variants={fadeUpVariant} className="text-cinema-muted text-base leading-relaxed max-w-xl mx-auto">
            Have a project in mind? Let's talk. Whether you're a brand looking to grow or a creator with a story to tell — we're here for it.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block section-label mb-2">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full bg-cinema-black border border-cinema-border text-cinema-cream px-4 py-3 text-sm
                               placeholder:text-cinema-border focus:outline-none focus:border-cinema-gold
                               transition-colors duration-300 font-body"
                  />
                </div>
                <div>
                  <label className="block section-label mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full bg-cinema-black border border-cinema-border text-cinema-cream px-4 py-3 text-sm
                               placeholder:text-cinema-border focus:outline-none focus:border-cinema-gold
                               transition-colors duration-300 font-body"
                  />
                </div>
              </div>

              <div>
                <label className="block section-label mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 99999 99999"
                  className="w-full bg-cinema-black border border-cinema-border text-cinema-cream px-4 py-3 text-sm
                             placeholder:text-cinema-border focus:outline-none focus:border-cinema-gold
                             transition-colors duration-300 font-body"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block section-label mb-2">Service *</label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                    className="w-full bg-cinema-black border border-cinema-border text-cinema-cream px-4 py-3 text-sm
                               focus:outline-none focus:border-cinema-gold transition-colors duration-300 font-body"
                  >
                    <option value="" disabled>Select service</option>
                    {SERVICE_OPTIONS.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block section-label mb-2">Budget</label>
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className="w-full bg-cinema-black border border-cinema-border text-cinema-cream px-4 py-3 text-sm
                               focus:outline-none focus:border-cinema-gold transition-colors duration-300 font-body"
                  >
                    <option value="" disabled>Select budget</option>
                    {BUDGET_OPTIONS.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block section-label mb-2">Message *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell us about your project..."
                  className="w-full bg-cinema-black border border-cinema-border text-cinema-cream px-4 py-3 text-sm
                             placeholder:text-cinema-border focus:outline-none focus:border-cinema-gold
                             transition-colors duration-300 font-body resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="cinema-btn-solid flex-1 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="flex items-center justify-center gap-3 bg-green-600 hover:bg-green-500 text-white px-7 py-3
                             font-mono text-xs tracking-cinematic uppercase transition-colors duration-300"
                >
                  <FaWhatsapp size={16} />
                  WhatsApp
                </button>
              </div>

              {status === 'success' && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-400 font-mono text-xs tracking-cinematic text-center"
                >
                  ✓ MESSAGE SENT — WE'LL BE IN TOUCH SOON
                </motion.p>
              )}
            </form>
          </motion.div>

          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            {/* Quick Contact */}
            <div className="bg-cinema-card border border-cinema-border p-8">
              <p className="section-label mb-6">Quick Contact</p>
              <div className="space-y-4">
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 group">
                  <div className="w-10 h-10 border border-green-600/40 flex items-center justify-center text-green-400 group-hover:bg-green-600/20 transition-colors duration-300">
                    <FaWhatsapp size={14} />
                  </div>
                  <div>
                    <p className="text-cinema-cream text-sm">WhatsApp</p>
                    <p className="text-cinema-muted text-xs">+91 99999 99999</p>
                  </div>
                </a>
                <a href="mailto:hello@brosproductions.in"
                  className="flex items-center gap-4 group">
                  <div className="w-10 h-10 border border-cinema-gold/30 flex items-center justify-center text-cinema-gold group-hover:bg-cinema-gold/10 transition-colors duration-300">
                    <FaEnvelope size={14} />
                  </div>
                  <div>
                    <p className="text-cinema-cream text-sm">Email</p>
                    <p className="text-cinema-muted text-xs">hello@brosproductions.in</p>
                  </div>
                </a>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-cinema-border flex items-center justify-center text-cinema-muted">
                    <FaMapMarkerAlt size={14} />
                  </div>
                  <div>
                    <p className="text-cinema-cream text-sm">Location</p>
                    <p className="text-cinema-muted text-xs">Chennai, Tamil Nadu, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-cinema-card border border-cinema-border p-8">
              <p className="section-label mb-6">Follow Our Journey</p>
              <div className="grid grid-cols-2 gap-3">
                {SOCIAL_LINKS.map(({ Icon, href, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 p-3 border border-cinema-border hover:border-cinema-gold/30 
                               text-cinema-muted ${color} transition-all duration-300 group`}
                  >
                    <Icon size={16} />
                    <span className="font-mono text-[11px] tracking-cinematic">{label.toUpperCase()}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* CTA Card */}
            <div className="relative border border-cinema-gold/40 p-8 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cinema-gold/5 to-transparent" />
              <div className="relative">
                <p className="font-display text-2xl text-cinema-cream italic mb-3">
                  "Your vision is waiting to become reality."
                </p>
                <p className="text-cinema-muted text-sm mb-4">
                  Let's build something extraordinary together.
                </p>
                <p className="font-mono text-[11px] text-cinema-gold tracking-cinematic">
                  — BROS PRODUCTIONS
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
