import { useState } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp, FaEnvelope, FaMapLocationDot, FaPaperPlane, FaInstagram, FaYoutube, FaLinkedin } from "react-icons/fa6";
import ThreeDCard from "../ui/ThreeDCard";
import { staggerContainer, fadeUpVariant } from "../../hooks/useReveal";

const WHATSAPP_NUMBER = "919962947115";
const EMAIL = "brosproductionn@gmail.com";

const SERVICES = [
  "Bros Production",
  "Digital Marketing",
  "Bros Clothing",
  "Bros Printora",
  "Brand Identity",
  "Short Film Shoot",
];

const SOCIAL_LINKS = [
  { Icon: FaInstagram, href: "https://www.instagram.com/_bros_production", label: "Instagram" },
  { Icon: FaYoutube, href: "https://www.youtube.com/@brosproductionn", label: "YouTube" },
  { Icon: FaWhatsapp, href: `https://wa.me/${WHATSAPP_NUMBER}`, label: "WhatsApp" },
  { Icon: FaLinkedin, href: "https://www.linkedin.com/in/bros-production-310aa93b3", label: "LinkedIn" },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Bros Production",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let msg = `Hello Bros Group!%0A%0A`;
    if (form.name) msg += `*Name:* ${form.name}%0A`;
    if (form.email) msg += `*Email:* ${form.email}%0A`;
    if (form.phone) msg += `*Phone:* ${form.phone}%0A`;
    if (form.service) msg += `*Service Required:* ${form.service}%0A`;
    if (form.message) msg += `*Message:* ${form.message}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="relative bg-studio-dark py-24 lg:py-36 overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-studio-emerald/10 blur-[160px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-16 text-center max-w-3xl mx-auto"
        >
          <motion.div variants={fadeUpVariant} className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="section-label">Start A Project</span>
            <div className="gold-line" />
          </motion.div>
          <motion.h2 variants={fadeUpVariant} className="section-title mb-4">
            Let's Build Something <span className="text-gradient-emerald">Extraordinary</span>
          </motion.h2>
          <motion.p variants={fadeUpVariant} className="text-studio-muted text-base leading-relaxed">
            Have an upcoming film project, marketing push, fashion line, or print batch? Reach out and let's get to work.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex"
          >
            <ThreeDCard className="w-full p-8 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-xs text-studio-muted uppercase mb-2">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Alex Smith"
                      className="w-full bg-studio-black border border-white/10 rounded-xl px-4 py-3.5 text-sm text-studio-cream placeholder:text-zinc-600 focus:border-studio-emerald transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-studio-muted uppercase mb-2">Your Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="alex@company.com"
                      className="w-full bg-studio-black border border-white/10 rounded-xl px-4 py-3.5 text-sm text-studio-cream placeholder:text-zinc-600 focus:border-studio-emerald transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs text-studio-muted uppercase mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 99629 47115"
                    className="w-full bg-studio-black border border-white/10 rounded-xl px-4 py-3.5 text-sm text-studio-cream placeholder:text-zinc-600 focus:border-studio-emerald transition-colors"
                  />
                </div>

                {/* Service Selector Pills */}
                <div>
                  <label className="block font-mono text-xs text-studio-muted uppercase mb-3">Select Service Category</label>
                  <div className="flex flex-wrap gap-2">
                    {SERVICES.map((svc) => (
                      <button
                        type="button"
                        key={svc}
                        onClick={() => setForm((prev) => ({ ...prev, service: svc }))}
                        className={`font-mono text-xs px-4 py-2 rounded-full border transition-all ${
                          form.service === svc
                            ? "bg-studio-emerald text-studio-black border-studio-emerald font-bold"
                            : "bg-white/5 border-white/10 text-studio-muted hover:border-white/20"
                        }`}
                      >
                        {svc}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs text-studio-muted uppercase mb-2">Project Brief & Details</label>
                  <textarea
                    name="message"
                    rows="4"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project timeline, goals, and budget..."
                    className="w-full bg-studio-black border border-white/10 rounded-xl px-4 py-3.5 text-sm text-studio-cream placeholder:text-zinc-600 focus:border-studio-emerald transition-colors resize-none"
                  />
                </div>

                <button type="submit" className="cinema-btn-solid w-full justify-center py-4 text-xs">
                  <FaPaperPlane size={12} /> Send Inquiry via WhatsApp
                </button>

                {submitted && (
                  <p className="font-mono text-xs text-emerald-400 text-center mt-2">
                    ✓ Opening WhatsApp to complete your message!
                  </p>
                )}
              </form>
            </ThreeDCard>
          </motion.div>

          {/* Quick Contact & Address Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex"
          >
            <ThreeDCard className="w-full p-8 md:p-10 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold text-studio-cream mb-6">
                  Direct Channels
                </h3>

                <div className="space-y-6 mb-10">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                      <FaWhatsapp size={20} />
                    </div>
                    <div>
                      <p className="font-display font-bold text-studio-cream text-base group-hover:text-emerald-400 transition-colors">
                        WhatsApp Instant
                      </p>
                      <p className="font-mono text-xs text-studio-muted">+91 99629 47115</p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${EMAIL}`}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-studio-emerald/10 border border-studio-emerald/30 flex items-center justify-center text-studio-emerald group-hover:scale-105 transition-transform">
                      <FaEnvelope size={18} />
                    </div>
                    <div>
                      <p className="font-display font-bold text-studio-cream text-base group-hover:text-studio-emerald transition-colors">
                        Email Desk
                      </p>
                      <p className="font-mono text-xs text-studio-muted">{EMAIL}</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-studio-muted">
                      <FaMapLocationDot size={18} />
                    </div>
                    <div>
                      <p className="font-display font-bold text-studio-cream text-base">Studio HQ</p>
                      <p className="font-mono text-xs text-studio-muted">Chennai, Tamil Nadu, India</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-6 border-t border-white/10">
                <p className="font-mono text-xs text-studio-muted uppercase mb-4">Follow Social Media</p>
                <div className="flex gap-3">
                  {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-studio-muted hover:text-studio-emerald hover:border-studio-emerald transition-all"
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </ThreeDCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
