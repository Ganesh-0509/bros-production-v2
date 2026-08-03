import { motion } from "framer-motion";
import { FaChartLine, FaBullhorn, FaMagnifyingGlass, FaHashtag, FaArrowRight } from "react-icons/fa6";
import ThreeDCard from "../ui/ThreeDCard";
import { staggerContainer, fadeUpVariant } from "../../hooks/useReveal";

const STATS = [
  { value: "50M+", label: "Total Social Impressions", color: "text-emerald-400" },
  { value: "100+", label: "Ad Campaigns Managed", color: "text-studio-gold" },
  { value: "4.8x", label: "Average Client ROAS", color: "text-teal-400" },
  { value: "98%", label: "Brand Retention Rate", color: "text-purple-400" },
];

const SERVICES = [
  {
    icon: FaBullhorn,
    title: "Brand Strategy & Ads",
    desc: "Targeted paid campaigns across Meta, Google, and YouTube designed for customer acquisition.",
  },
  {
    icon: FaHashtag,
    title: "Social Media Growth",
    desc: "Viral short-form video creation (Reels & Shorts), content strategy, and community engagement.",
  },
  {
    icon: FaMagnifyingGlass,
    title: "SEO & Digital Visibility",
    desc: "Search engine optimization and organic brand positioning that drives continuous traffic.",
  },
  {
    icon: FaChartLine,
    title: "Analytics & Scaling",
    desc: "Transparent conversion tracking and funnel optimization to turn views into revenue.",
  },
];

export default function Marketing({ marketingShowcases, results, testimonials }) {
  return (
    <section id="marketing" className="relative bg-studio-black py-24 lg:py-36 overflow-hidden">
      {/* Background Radial Accent */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-emerald-500/10 blur-[160px] pointer-events-none rounded-full" />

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
            <span className="section-label">Digital Marketing & Growth</span>
            <div className="gold-line" />
          </motion.div>
          <motion.h2 variants={fadeUpVariant} className="section-title mb-4">
            Turn Views Into <span className="text-gradient-emerald">Loyal Customers</span>
          </motion.h2>
          <motion.p variants={fadeUpVariant} className="text-studio-muted text-base leading-relaxed">
            We build high-converting marketing campaigns, viral content pipelines, and brand positioning strategies that scale businesses predictable revenue.
          </motion.p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-card p-6 text-center border-white/5 hover:border-emerald-500/30"
            >
              <h3 className={`font-display text-4xl sm:text-5xl font-extrabold mb-2 ${stat.color}`}>
                {stat.value}
              </h3>
              <p className="font-mono text-xs text-studio-muted uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {SERVICES.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex"
              >
                <ThreeDCard className="p-6 flex flex-col justify-between w-full">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                      <Icon size={20} />
                    </div>
                    <h4 className="font-display text-xl font-bold text-studio-cream mb-3">
                      {svc.title}
                    </h4>
                    <p className="text-studio-muted text-sm leading-relaxed mb-6">
                      {svc.desc}
                    </p>
                  </div>
                  <a
                    href="#contact"
                    className="font-mono text-xs text-studio-emerald hover:text-emerald-300 font-semibold inline-flex items-center gap-1.5 transition-colors"
                  >
                    Learn Strategy <FaArrowRight size={10} />
                  </a>
                </ThreeDCard>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <div className="glass-card p-8 md:p-12 text-center max-w-4xl mx-auto border-emerald-500/30 bg-gradient-to-r from-studio-card via-emerald-950/20 to-studio-card">
          <h3 className="font-display text-3xl md:text-4xl font-extrabold text-studio-cream mb-4">
            Ready to Scale Your Brand's Digital Footprint?
          </h3>
          <p className="text-studio-muted text-base max-w-xl mx-auto mb-8">
            Schedule a growth consultation with the Bros Marketing team and get a customized campaign breakdown.
          </p>
          <a href="#contact" className="cinema-btn-solid text-xs py-3.5 px-8">
            Book Marketing Audit
          </a>
        </div>
      </div>
    </section>
  );
}
