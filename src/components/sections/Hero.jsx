import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { FaPlay, FaFilm, FaChartLine, FaShirt, FaPrint, FaArrowRight } from "react-icons/fa6";
import ThreeDCard from "../ui/ThreeDCard";
import heroVideoBg from "../../assets/videos/bros_prod_landing_animation.mp4";

const ROTATING_TEXTS = ["CREATIONS.", "REELS.", "BRANDS.", "APPAREL.", "PRINTS."];

const PILLARS = [
  {
    id: "production",
    title: "Bros Production",
    badge: "Film Production & Ads",
    desc: "Cinematic commercial ad shoots, narrative short films, brand reels, color grading, and studio post-production.",
    icon: FaFilm,
    accentHex: "#E11D48",
    color: "text-[#E11D48]",
    stats: "100+ Ad & Short Films",
    href: "#production",
    mediaPreview: "Production Showreel",
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    badge: "Growth & SEO Pipelines",
    desc: "Performance paid advertising across Meta & Google, viral content pipelines, SEO, and corporate growth strategy.",
    icon: FaChartLine,
    accentHex: "#06B6D4",
    color: "text-[#06B6D4]",
    stats: "+50M Audience Reach",
    href: "#marketing",
    mediaPreview: "Growth Analytics Engine",
  },
  {
    id: "clothing",
    title: "Bros Clothing",
    badge: "Streetwear & Apparel",
    desc: "Custom streetwear collections, graphic merchandise, oversized tees, hoodies, and corporate uniforms.",
    icon: FaShirt,
    accentHex: "#84CC16",
    color: "text-[#84CC16]",
    stats: "Custom Apparel Merch",
    href: "/clothing",
    isRoute: true,
    mediaPreview: "3D Product Renders",
  },
  {
    id: "printora",
    title: "Bros Printora",
    badge: "High-Gloss Printing",
    desc: "Custom wall posters, polaroid prints, luxury business cards, vinyl banners, and event print collateral.",
    icon: FaPrint,
    accentHex: "#D946EF",
    color: "text-[#D946EF]",
    stats: "50,000+ Prints Delivered",
    href: "/printora",
    isRoute: true,
    mediaPreview: "Texture-Mapped Previews",
  },
];

const MARQUEE_TEXT =
  "BROS PRODUCTION · BROS DIGITAL MARKETING · BROS CLOTHING · BROS PRINTORA · CINEMATIC AD SHOOTS · BRANDING · CUSTOM STREETWEAR · HD PRINTING · ";

export default function Hero({ data }) {
  const [activePillar, setActivePillar] = useState("production");
  const [textIndex, setTextIndex] = useState(0);
  const [showVideoModal, setShowVideoModal] = useState(false);

  const selectedPillar = PILLARS.find((p) => p.id === activePillar) || PILLARS[0];

  // Y-axis perspective rotating text effect per PDF spec
  useEffect(() => {
    const timer = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % ROTATING_TEXTS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col justify-between overflow-hidden bg-studio-canvas pt-28 pb-8"
    >
      {/* Dynamic Ambient Background Video Layer (Matching Clothing/Printora Landing Pages) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover filter saturate-150 contrast-125"
        >
          <source src={heroVideoBg} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-studio-canvas/80 via-studio-canvas/50 to-studio-canvas" />
      </div>

      {/* Background SVG Vector Beam Light System (refactor.pdf Page 4) */}
      <div className="absolute inset-0 pointer-events-none opacity-25 z-0">
        <svg className="w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <path
            d="M -100 200 C 300 50, 700 400, 1100 100"
            fill="none"
            stroke="url(#gradientBeam)"
            strokeWidth="2"
          />
          <path
            d="M -100 600 C 400 800, 600 200, 1100 700"
            fill="none"
            stroke="url(#gradientBeam)"
            strokeWidth="1.5"
          />
          <defs>
            <linearGradient id="gradientBeam" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#E11D48" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 flex-1 flex flex-col justify-center">
        {/* Pre-Header Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="gold-line" />
          <span className="section-label">Bros Companies</span>
          <div className="gold-line" />
        </motion.div>

        {/* Kinetic Headline Component with Y-Axis Perspective Rotation (refactor.pdf Page 4) */}
        <div className="mb-6">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.02] text-studio-text"
          >
            <span className="block">ONE VISION. MULTIPLE</span>
            <span className="block h-[1.2em] relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_TEXTS[textIndex]}
                  initial={{ rotateX: -90, opacity: 0, y: 20 }}
                  animate={{ rotateX: 0, opacity: 1, y: 0 }}
                  exit={{ rotateX: 90, opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  style={{ transformOrigin: "50% 50% -20px" }}
                  className="absolute left-0 top-0 text-gradient-gold"
                >
                  {ROTATING_TEXTS[textIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="text-studio-muted text-base sm:text-lg md:text-xl font-body max-w-2xl leading-relaxed mb-8"
        >
          Film Production. Digital Growth Pipelines. Custom Streetwear Apparel. High-Gloss Printing. A dark glassmorphic studio architecture unifying 4 corporate divisions under one umbrella.
        </motion.p>

        {/* Dual Call-to-Action Cluster (refactor.pdf Page 4) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="flex flex-wrap items-center gap-4 mb-12"
        >
          {/* Primary CTA: Moving Border Gradient */}
          <button
            onClick={() => scrollToSection("#services")}
            className="cinema-btn-solid text-xs py-3.5 px-8 relative overflow-hidden group"
          >
            <span className="relative z-10">Explore Business Verticals</span>
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

          {/* Secondary CTA: Glassmorphic Video Lightbox Button */}
          <button
            onClick={() => setShowVideoModal(true)}
            className="glass-md text-studio-text hover:text-studio-gold border border-white/10 px-7 py-3.5 rounded-full font-mono text-xs uppercase tracking-wider inline-flex items-center gap-3 transition-all duration-300 hover:border-studio-gold/50"
          >
            <div className="w-6 h-6 rounded-full bg-studio-gold/20 flex items-center justify-center text-studio-gold">
              <FaPlay size={9} />
            </div>
            Watch Collective Reel
          </button>
        </motion.div>

        {/* Interactive 4-Pillar Vertical Switcher Dock (refactor.pdf Page 4) */}
        <div className="mb-12">
          {/* Segmented Pill Dock */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 glass-md rounded-full max-w-2xl mb-8 border border-white/10">
            {PILLARS.map((p) => {
              const isActive = activePillar === p.id;
              const Icon = p.icon;
              return (
                <button
                  key={p.id}
                  onClick={() => setActivePillar(p.id)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-full font-mono text-xs tracking-wider transition-all relative ${
                    isActive ? "text-studio-canvas font-bold" : "text-studio-muted hover:text-studio-text"
                  }`}
                >
                  {/* Background Highlight Pill Physics (k=350, c=28, m=0.8 per PDF spec) */}
                  {isActive && (
                    <motion.div
                      layoutId="activeDockPill"
                      transition={{ type: "spring", stiffness: 350, damping: 28, mass: 0.8 }}
                      className="absolute inset-0 bg-studio-gold rounded-full z-0"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon size={14} />
                    <span className="hidden sm:inline">{p.title}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dual-Column Viewport */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Description & Metrics Column */}
            <ThreeDCard
              accentColor={selectedPillar.accentHex}
              className="lg:col-span-6 p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span
                    className="font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full border bg-white/5"
                    style={{ color: selectedPillar.accentHex, borderColor: `${selectedPillar.accentHex}40` }}
                  >
                    {selectedPillar.stats}
                  </span>
                  <selectedPillar.icon size={22} className={selectedPillar.color} />
                </div>

                <h3 className="font-display text-3xl font-extrabold text-studio-text mb-4">
                  {selectedPillar.title}
                </h3>
                <p className="text-studio-muted text-base leading-relaxed mb-8">
                  {selectedPillar.desc}
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                {selectedPillar.isRoute ? (
                  <Link
                    to={selectedPillar.href}
                    className="cinema-btn-solid text-xs py-3 px-6 inline-flex items-center gap-2"
                  >
                    Enter {selectedPillar.title} <FaArrowRight size={12} />
                  </Link>
                ) : (
                  <a
                    href={selectedPillar.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(selectedPillar.href);
                    }}
                    className="cinema-btn-solid text-xs py-3 px-6 inline-flex items-center gap-2"
                  >
                    Enter {selectedPillar.title} <FaArrowRight size={12} />
                  </a>
                )}
                <span className="font-mono text-xs text-studio-muted">{selectedPillar.badge}</span>
              </div>
            </ThreeDCard>

            {/* Right Interactive Preview Stage */}
            <ThreeDCard
              accentColor={selectedPillar.accentHex}
              className="lg:col-span-6 p-8 flex flex-col items-center justify-center text-center bg-gradient-to-br from-studio-card to-studio-canvas"
            >
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 border border-white/10 bg-white/5" style={{ color: selectedPillar.accentHex }}>
                <selectedPillar.icon size={30} />
              </div>
              <span className="font-mono text-xs uppercase tracking-widest text-studio-muted mb-2 font-semibold">
                Interactive Preview Stage
              </span>
              <h4 className="font-display text-2xl font-bold text-studio-text mb-3">
                {selectedPillar.mediaPreview}
              </h4>
              <p className="text-studio-muted text-xs max-w-sm leading-relaxed mb-6">
                Real-time asset viewport rendering showreels, live campaign growth lines, 3D clothing pins, and high-definition UV print masks.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 glass-sm font-mono text-[11px] text-studio-gold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live GPU Render Engine Active
              </div>
            </ThreeDCard>
          </div>
        </div>
      </div>

      {/* Collective Reel Video Modal Lightbox (refactor.pdf Page 4) */}
      <AnimatePresence>
        {showVideoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            // Modal Lightbox Scale Physics from refactor.pdf Page 7: k=200, c=20, m=1.2
            transition={{ type: "spring", stiffness: 200, damping: 20, mass: 1.2 }}
            className="fixed inset-0 z-50 bg-studio-canvas/90 backdrop-blur-2xl flex items-center justify-center p-4 md:p-8"
            onClick={() => setShowVideoModal(false)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="glass-lg max-w-4xl w-full p-6 md:p-8 rounded-3xl relative border border-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="font-mono text-xs text-studio-gold uppercase tracking-wider">Collective Showreel</span>
                  <h3 className="font-display text-2xl font-bold text-studio-text">Bros Companies Media Reel</h3>
                </div>
                <button
                  onClick={() => setShowVideoModal(false)}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-studio-text hover:bg-white/10"
                >
                  ✕
                </button>
              </div>

              <div className="aspect-video bg-studio-canvas rounded-2xl overflow-hidden border border-white/10 flex items-center justify-center">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/?listType=user_uploads&list=brosproductionn"
                  title="Bros Collective Reel"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
