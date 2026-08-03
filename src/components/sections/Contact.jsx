import { useState } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp, FaEnvelope, FaMapLocationDot, FaPaperPlane, FaInstagram, FaYoutube, FaLinkedin, FaCloudArrowUp } from "react-icons/fa6";
import ThreeDCard from "../ui/ThreeDCard";
import { staggerContainer, fadeUpVariant } from "../../hooks/useReveal";

const WHATSAPP_NUMBER = "919962947115";
const EMAIL = "brosproductionn@gmail.com";

const VERTICAL_TOKENS = [
  { id: "production", name: "Bros Production", color: "#E11D48" },
  { id: "marketing", name: "Digital Marketing", color: "#06B6D4" },
  { id: "clothing", name: "Bros Clothing", color: "#84CC16" },
  { id: "printora", name: "Bros Printora", color: "#D946EF" },
];

const BUDGET_TIERS = [
  "₹25,000 - ₹50,000 (Local Campaign)",
  "₹50,000 - ₹1,50,000 (Regional Launch)",
  "₹1,50,000 - ₹5,000,00 (State Campaign)",
  "₹5,00,000+ (National / Enterprise)",
];

const SOCIAL_LINKS = [
  { Icon: FaInstagram, href: "https://www.instagram.com/_bros_production", label: "Instagram" },
  { Icon: FaYoutube, href: "https://www.youtube.com/@brosproductionn", label: "YouTube" },
  { Icon: FaWhatsapp, href: `https://wa.me/${WHATSAPP_NUMBER}`, label: "WhatsApp" },
  { Icon: FaLinkedin, href: "https://www.linkedin.com/in/bros-production-310aa93b3", label: "LinkedIn" },
];

export default function Contact() {
  const [selectedVertical, setSelectedVertical] = useState("production");
  const [budgetIndex, setBudgetIndex] = useState(1);
  const [dragOver, setDragOver] = useState(false);
  const [files, setFiles] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const activeToken = VERTICAL_TOKENS.find((v) => v.id === selectedVertical) || VERTICAL_TOKENS[0];

  const handleFileDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFiles = Array.from(e.dataTransfer.files).map((f) => f.name);
      setFiles((prev) => [...prev, ...droppedFiles]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let msg = `Hello Bros Companies!%0A%0A`;
    if (form.name) msg += `*Name:* ${form.name}%0A`;
    if (form.email) msg += `*Email:* ${form.email}%0A`;
    if (form.phone) msg += `*Phone:* ${form.phone}%0A`;
    msg += `*Selected Division:* ${activeToken.name}%0A`;
    msg += `*Estimated Budget:* ${BUDGET_TIERS[budgetIndex]}%0A`;
    if (files.length > 0) msg += `*Attached Files:* ${files.join(", ")}%0A`;
    if (form.message) msg += `*Message:* ${form.message}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="relative bg-studio-canvas py-24 lg:py-36 overflow-hidden">
      {/* Dynamic Background Accent Glow matching active vertical */}
      <div
        className="absolute top-1/2 right-10 w-96 h-96 blur-[180px] pointer-events-none rounded-full transition-colors duration-500"
        style={{ backgroundColor: `${activeToken.color}20` }}
      />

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
            <span className="section-label">Intake Workflow</span>
            <div className="gold-line" />
          </motion.div>
          <motion.h2 variants={fadeUpVariant} className="section-title mb-4">
            Project <span className="text-gradient-gold">Intake Desk</span>
          </motion.h2>
          <motion.p variants={fadeUpVariant} className="text-studio-muted text-base leading-relaxed">
            Interactive workflow supporting target division selection, spring-driven budget sliders, and direct asset dropzones.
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
            <ThreeDCard accentColor={activeToken.color} className="w-full p-8 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* 1. Vertical Selector Grid (refactor.pdf Page 6) */}
                <div>
                  <label className="block font-mono text-xs text-studio-muted uppercase mb-3">
                    1. Select Corporate Division *
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {VERTICAL_TOKENS.map((v) => {
                      const isSelected = selectedVertical === v.id;
                      return (
                        <button
                          type="button"
                          key={v.id}
                          onClick={() => setSelectedVertical(v.id)}
                          className={`p-3.5 rounded-xl border text-left font-mono text-xs font-semibold transition-all ${
                            isSelected
                              ? "glass-md text-studio-text shadow-lg"
                              : "bg-white/5 border-white/10 text-studio-muted hover:border-white/20"
                          }`}
                          style={{
                            borderColor: isSelected ? v.color : undefined,
                            color: isSelected ? v.color : undefined,
                          }}
                        >
                          ● {v.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Dynamic Range Slider (refactor.pdf Page 6) */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="font-mono text-xs text-studio-muted uppercase">
                      2. Estimated Budget Expectation
                    </label>
                    <span className="font-mono text-xs font-bold" style={{ color: activeToken.color }}>
                      {BUDGET_TIERS[budgetIndex]}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="3"
                    step="1"
                    value={budgetIndex}
                    onChange={(e) => setBudgetIndex(parseInt(e.target.value))}
                    className="w-full h-2 bg-studio-canvas rounded-lg appearance-none cursor-pointer accent-amber-500"
                  />
                </div>

                {/* Name & Email Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-xs text-studio-muted uppercase mb-2">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                      placeholder="Alex Smith"
                      className="w-full bg-studio-canvas border border-white/10 rounded-xl px-4 py-3.5 text-sm text-studio-text placeholder:text-zinc-600 focus:border-amber-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-studio-muted uppercase mb-2">Your Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                      placeholder="alex@company.com"
                      className="w-full bg-studio-canvas border border-white/10 rounded-xl px-4 py-3.5 text-sm text-studio-text placeholder:text-zinc-600 focus:border-amber-500 transition-colors"
                    />
                  </div>
                </div>

                {/* 3. Interactive Asset Dropzone (refactor.pdf Page 6) */}
                <div>
                  <label className="block font-mono text-xs text-studio-muted uppercase mb-2">
                    3. Project Brief & Asset Dropzone
                  </label>
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragOver(true);
                    }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleFileDrop}
                    className={`border-2 border-dashed rounded-xl p-6 text-center transition-all ${
                      dragOver ? "border-amber-500 bg-amber-500/10" : "border-white/10 bg-studio-canvas/50"
                    }`}
                  >
                    <FaCloudArrowUp size={24} className="mx-auto mb-2 text-studio-muted" />
                    <p className="font-mono text-xs text-studio-muted mb-1">
                      Drag & Drop project brief files or script assets here
                    </p>
                    {files.length > 0 && (
                      <p className="font-mono text-xs text-emerald-400 font-bold mt-2">
                        Attached ({files.length}): {files.join(", ")}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs text-studio-muted uppercase mb-2">Message</label>
                  <textarea
                    rows="3"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Provide additional details regarding deliverables and timelines..."
                    className="w-full bg-studio-canvas border border-white/10 rounded-xl px-4 py-3 text-sm text-studio-text placeholder:text-zinc-600 focus:border-amber-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="cinema-btn-solid w-full justify-center py-4 text-xs"
                  style={{ backgroundColor: activeToken.color, color: "#050507" }}
                >
                  <FaPaperPlane size={12} /> Dispatch Intake Brief via WhatsApp
                </button>

                {submitted && (
                  <p className="font-mono text-xs text-emerald-400 text-center mt-2">
                    ✓ Dispatching brief details to WhatsApp!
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
            <ThreeDCard accentColor={activeToken.color} className="w-full p-8 md:p-10 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold text-studio-text mb-6">
                  Direct Channels
                </h3>

                <div className="space-y-6 mb-10">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform">
                      <FaWhatsapp size={20} />
                    </div>
                    <div>
                      <p className="font-display font-bold text-studio-text text-base group-hover:text-amber-400 transition-colors">
                        WhatsApp Instant
                      </p>
                      <p className="font-mono text-xs text-studio-muted">+91 99629 47115</p>
                    </div>
                  </a>

                  <a href={`mailto:${EMAIL}`} className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform">
                      <FaEnvelope size={18} />
                    </div>
                    <div>
                      <p className="font-display font-bold text-studio-text text-base group-hover:text-cyan-400 transition-colors">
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
                      <p className="font-display font-bold text-studio-text text-base">Studio HQ</p>
                      <p className="font-mono text-xs text-studio-muted">Chennai, Tamil Nadu, India</p>
                    </div>
                  </div>
                </div>
              </div>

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
                      className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-studio-muted hover:text-studio-gold hover:border-studio-gold transition-all"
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
