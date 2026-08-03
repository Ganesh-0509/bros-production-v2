import { motion } from "framer-motion";
import { FaPlay } from "react-icons/fa6";

const MARQUEE_TEXT =
  "PRODUCTION · STORYTELLING · DIGITAL MARKETING · CLOTHINGS · SHORT FILMS · AD FILMS · DESIGN · ";

export default function Hero({ data }) {
  // ── Sanity data with fallback ──────────────────────────────────
  const line1 = data?.line1 || "One Vision";
  const line2 = data?.line2 || "Multiple Creations";
  const tagline =
    data?.tagline ||
    "Production. Marketing. Clothing. Print.\nEverything your brand needs to be seen, remembered, and celebrated.";

  const scrollToWork = () => {
    document
      .querySelector("#production")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col overflow-hidden bg-cinema-black"
    >
      {/* Background: cinematic gradient */}
      <div className="hero-cinematic-bg absolute inset-0 z-0" />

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
          <span className="section-label">Bros Group of Companies</span>
          <div className="gold-line" />
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.5,
            duration: 0.9,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="font-display font-light leading-[0.95] mb-8"
          style={{ fontSize: "clamp(3.5rem, 10vw, 8rem)" }}
        >
          <span className="block">
            <span className="text-cinema-cream">{line1}</span>
          </span>
          <span className="block">
            <span className="text-gradient-gold italic">{line2}</span>
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="text-cinema-muted text-base md:text-lg font-body max-w-xl leading-relaxed mb-12"
        >
          {tagline.split("\n").map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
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
          <span className="font-mono text-[10px] text-cinema-muted tracking-ultra uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-cinema-gold to-transparent"
          />
        </motion.div>
      </div>

      {/* Marquee Strip */}
      <div className="relative z-10 border-t border-cinema-border/30 overflow-hidden">
        <div
          className="flex whitespace-nowrap py-3"
          style={{ animation: "marquee 30s linear infinite" }}
        >
          {[...Array(4)].map((_, i) => (
            <span
              key={i}
              className="font-mono text-[10px] text-cinema-gold/40 tracking-ultra uppercase mx-0"
            >
              {MARQUEE_TEXT}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
