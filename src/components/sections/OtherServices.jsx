import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaFilm, FaChartLine, FaShirt, FaPrint, FaArrowRight, FaLocationDot } from "react-icons/fa6";
import ThreeDCard from "../ui/ThreeDCard";
import { staggerContainer, fadeUpVariant } from "../../hooks/useReveal";

export default function OtherServices() {
  const [textureRevealed, setTextureRevealed] = useState(false);
  const [pinHovered, setPinHovered] = useState(false);

  return (
    <section id="services" className="relative bg-studio-canvas py-24 lg:py-36 overflow-hidden">
      {/* Background Accent Lighting */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#E11D48]/10 blur-[180px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#D946EF]/10 blur-[180px] pointer-events-none rounded-full" />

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
            <span className="section-label">Bento Matrix Architecture</span>
            <div className="gold-line" />
          </motion.div>
          <motion.h2 variants={fadeUpVariant} className="section-title mb-4">
            Corporate Divisions <span className="text-gradient-gold">& Matrix</span>
          </motion.h2>
          <motion.p variants={fadeUpVariant} className="text-studio-muted text-base leading-relaxed">
            Asymmetric structural bento grid mapping Film Production, Digital Growth, Custom Apparel, and Texture-Mapped Printora media.
          </motion.p>
        </motion.div>

        {/* Bento Grid Matrix (refactor.pdf Page 4 & 5) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* ── Bento Card 1: 3D Tilt Production Showcase (Span 8 Cols) ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 flex"
          >
            <ThreeDCard accentColor="#E11D48" className="w-full p-8 md:p-10 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full bg-[#E11D48]/15 border border-[#E11D48]/30 text-[#E11D48] font-semibold">
                    Span 8 · Film & Ad Production
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-[#E11D48]/15 border border-[#E11D48]/30 flex items-center justify-center text-[#E11D48]">
                    <FaFilm size={22} />
                  </div>
                </div>

                <h3 className="font-display text-3xl md:text-4xl font-extrabold text-studio-text mb-4 group-hover:text-[#E11D48] transition-colors duration-300">
                  Bros Production House
                </h3>
                <p className="text-studio-muted text-base leading-relaxed mb-8">
                  3D tilt production showcase with real-time cursor tracking offsets up to 15 degrees in 3D space. Direction, cinematography, commercial ad films, and post-production suites.
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {["Ad Films", "Short Films", "Brand Shoots", "Color Grading"].map((tag) => (
                    <span key={tag} className="font-mono text-xs text-studio-text px-3 py-1 rounded-full bg-white/5 border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <Link to="/#production" className="cinema-btn-solid text-xs py-3 px-6 inline-flex items-center gap-2">
                  Explore Film Showcase <FaArrowRight size={12} />
                </Link>
                <span className="font-mono text-xs text-studio-muted">Cinema Spec</span>
              </div>
            </ThreeDCard>
          </motion.div>

          {/* ── Bento Card 2: Digital Growth Analytics Engine (Span 4 Cols) ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-4 flex"
          >
            <ThreeDCard accentColor="#06B6D4" className="w-full p-8 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full bg-[#06B6D4]/15 border border-[#06B6D4]/30 text-[#06B6D4] font-semibold">
                    Span 4 · Analytics
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-[#06B6D4]/15 border border-[#06B6D4]/30 flex items-center justify-center text-[#06B6D4]">
                    <FaChartLine size={20} />
                  </div>
                </div>

                <h3 className="font-display text-2xl font-extrabold text-studio-text mb-3 group-hover:text-[#06B6D4] transition-colors duration-300">
                  Growth Analytics Engine
                </h3>
                <p className="text-studio-muted text-sm leading-relaxed mb-6">
                  Embedded interactive live graph displaying performance metrics with animated SVG draw lines and neon hover nodes.
                </p>

                {/* Animated SVG Draw Line Metric Widget */}
                <div className="p-4 glass-sm rounded-xl border border-white/10 mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-mono text-[11px] text-studio-muted">Campaign ROAS</span>
                    <span className="font-mono text-xs font-bold text-[#06B6D4]">4.8x Active</span>
                  </div>
                  <svg className="w-full h-12" viewBox="0 0 200 50">
                    <path
                      d="M 0 40 Q 50 10, 100 35 T 200 5"
                      fill="none"
                      stroke="#06B6D4"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle cx="200" cy="5" r="4" fill="#06B6D4" className="animate-ping" />
                  </svg>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <Link to="/#marketing" className="font-mono text-xs text-[#06B6D4] hover:underline font-semibold">
                  Growth Pipelines →
                </Link>
              </div>
            </ThreeDCard>
          </motion.div>

          {/* ── Bento Card 3: Apparel Catalog 3D Pin Card (Span 4 Cols) ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="lg:col-span-4 flex"
          >
            <ThreeDCard
              accentColor="#84CC16"
              className="w-full p-8 flex flex-col justify-between group"
            >
              <div
                onMouseEnter={() => setPinHovered(true)}
                onMouseLeave={() => setPinHovered(false)}
                className="relative"
              >
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full bg-[#84CC16]/15 border border-[#84CC16]/30 text-[#84CC16] font-semibold">
                    Span 4 · Streetwear
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-[#84CC16]/15 border border-[#84CC16]/30 flex items-center justify-center text-[#84CC16]">
                    <FaShirt size={20} />
                  </div>
                </div>

                <h3 className="font-display text-2xl font-extrabold text-studio-text mb-3 group-hover:text-[#84CC16] transition-colors duration-300">
                  Bros Clothing
                </h3>
                <p className="text-studio-muted text-sm leading-relaxed mb-6">
                  Streetwear showcase featuring an animated 3D pin component that pops up on hover, directing users to drop collections.
                </p>

                {/* Animated 3D Pin Component */}
                <motion.div
                  animate={{ y: pinHovered ? -12 : 0, scale: pinHovered ? 1.05 : 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="glass-sm p-4 rounded-xl border border-[#84CC16]/40 flex items-center gap-3 mb-6"
                >
                  <div className="w-8 h-8 rounded-full bg-[#84CC16] text-studio-canvas flex items-center justify-center font-bold">
                    <FaLocationDot size={14} />
                  </div>
                  <div>
                    <span className="font-mono text-xs text-studio-text font-bold block">New Collection Drop</span>
                    <span className="font-mono text-[10px] text-studio-muted">Tap to view oversized merch</span>
                  </div>
                </motion.div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <Link to="/clothing" className="cinema-btn text-xs py-2.5 px-5">
                  Apparel Line →
                </Link>
              </div>
            </ThreeDCard>
          </motion.div>

          {/* ── Bento Card 4: Printora Texture Reveal Canvas (Span 8 Cols) ── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="lg:col-span-8 flex"
          >
            <ThreeDCard accentColor="#D946EF" className="w-full p-8 md:p-10 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full bg-[#D946EF]/15 border border-[#D946EF]/30 text-[#D946EF] font-semibold">
                    Span 8 · Canvas Reveal Mask
                  </span>
                  <div className="w-12 h-12 rounded-2xl bg-[#D946EF]/15 border border-[#D946EF]/30 flex items-center justify-center text-[#D946EF]">
                    <FaPrint size={22} />
                  </div>
                </div>

                <h3 className="font-display text-3xl md:text-4xl font-extrabold text-studio-text mb-4 group-hover:text-[#D946EF] transition-colors duration-300">
                  Bros Printora Texture Canvas
                </h3>
                <p className="text-studio-muted text-base leading-relaxed mb-6">
                  Interactive print collateral showcase where hovering reveals hidden high-definition UV textures beneath an SVG mask layer. Custom business cards, wall posters, and polaroid prints.
                </p>

                {/* SVG Texture Mask Reveal Box */}
                <div
                  onMouseEnter={() => setTextureRevealed(true)}
                  onMouseLeave={() => setTextureRevealed(false)}
                  className="relative h-24 rounded-xl border border-[#D946EF]/30 overflow-hidden mb-6 cursor-pointer flex items-center justify-center transition-all"
                  style={{
                    background: textureRevealed
                      ? "radial-gradient(circle at center, #D946EF40 0%, #0F0F14 100%)"
                      : "rgba(15, 15, 20, 0.8)",
                  }}
                >
                  <span className="font-mono text-xs text-[#D946EF] font-bold tracking-widest uppercase">
                    {textureRevealed ? "✨ High-Definition UV Texture Revealed!" : "Hover Cursor Here To Reveal UV Print Mask Layer"}
                  </span>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <Link to="/printora" className="cinema-btn-solid text-xs py-3 px-6 inline-flex items-center gap-2">
                  Order Print Collateral <FaArrowRight size={12} />
                </Link>
                <span className="font-mono text-xs text-studio-muted">UV Print Mask Tech</span>
              </div>
            </ThreeDCard>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
