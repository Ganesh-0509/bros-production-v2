import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlay, FaFilm, FaChartLine, FaShirt, FaPrint, FaArrowRight } from "react-icons/fa6";
import ThreeDCard from "../ui/ThreeDCard";

const PILLARS = [
  {
    id: "production",
    title: "Bros Production",
    badge: "Film & Ad Production",
    desc: "Short films, commercial ad shoots, brand storytelling, and high-end video post-production.",
    icon: FaFilm,
    accent: "from-red-500 to-rose-600",
    color: "text-red-400",
    border: "border-red-500/40",
    stats: "100+ Commercial & Ad Films",
    href: "#production",
  },
  {
    id: "marketing",
    title: "Digital Marketing",
    badge: "Growth & Branding",
    desc: "Data-driven social strategy, performance campaigns, viral content, and brand positioning.",
    icon: FaChartLine,
    accent: "from-emerald-400 to-teal-600",
    color: "text-emerald-400",
    border: "border-emerald-500/40",
    stats: "+50M Audience Reach",
    href: "#marketing",
  },
  {
    id: "clothing",
    title: "Bros Clothing",
    badge: "Streetwear & Apparel",
    desc: "Premium merchandise, custom apparel lines, fashion design, and high-grade textile prints.",
    icon: FaShirt,
    accent: "from-orange-400 to-amber-600",
    color: "text-orange-400",
    border: "border-orange-500/40",
    stats: "Custom Fashion Lines",
    href: "/clothing",
    isRoute: true,
  },
  {
    id: "printora",
    title: "Bros Printora",
    badge: "Custom Prints & Media",
    desc: "Business cards, luxury wall posters, polaroid prints, banners, and bespoke branding materials.",
    icon: FaPrint,
    accent: "from-indigo-400 to-purple-600",
    color: "text-purple-400",
    border: "border-purple-500/40",
    stats: "50,000+ Prints Delivered",
    href: "/printora",
    isRoute: true,
  },
];

const MARQUEE_TEXT =
  "BROS PRODUCTION · DIGITAL MARKETING · BROS CLOTHING · BROS PRINTORA · SHORT FILMS · AD SHOOTS · BRANDING · CUSTOM PRINTS · ";

export default function Hero({ data }) {
  const [activePillar, setActivePillar] = useState("production");
  const selectedPillar = PILLARS.find((p) => p.id === activePillar) || PILLARS[0];

  const scrollToSection = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col justify-between overflow-hidden bg-studio-black pt-28 pb-8"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-studio-emerald/10 blur-[140px] pointer-events-none rounded-full" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 flex-1 flex flex-col justify-center">
        {/* Pre-Header Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="gold-line" />
          <span className="section-label">Bros Group of Companies</span>
          <div className="gold-line" />
        </motion.div>

        {/* Main Geometric Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.02] mb-8"
        >
          <span className="block text-studio-cream">One Vision.</span>
          <span className="block text-gradient-emerald">Four Powerhouses.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-studio-muted text-base sm:text-lg md:text-xl font-body max-w-2xl leading-relaxed mb-10"
        >
          Production. Digital Marketing. Clothing. Printing. A unified creative collective built to turn ideas into shipped products and brands into category leaders.
        </motion.p>

        {/* Interactive 4-Pillar Tab Switcher */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Left Tab Options */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const isActive = activePillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  onClick={() => setActivePillar(pillar.id)}
                  className={`flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-300 ${
                    isActive
                      ? "bg-studio-card border-studio-emerald/60 shadow-lg shadow-emerald-950/20"
                      : "bg-studio-card/40 border-white/5 hover:border-white/20 hover:bg-studio-card/60"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        isActive
                          ? "bg-studio-emerald text-studio-black"
                          : "bg-white/5 text-studio-muted"
                      } transition-colors duration-300`}
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <h4 className={`font-display text-base font-bold ${isActive ? "text-studio-cream" : "text-studio-cream/80"}`}>
                        {pillar.title}
                      </h4>
                      <p className="font-mono text-xs text-studio-muted">{pillar.badge}</p>
                    </div>
                  </div>
                  <FaArrowRight
                    size={14}
                    className={`transition-transform duration-300 ${
                      isActive ? "text-studio-emerald translate-x-1" : "text-studio-muted/40"
                    }`}
                  />
                </button>
              );
            })}
          </motion.div>

          {/* Right Active Pillar Preview Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="lg:col-span-7 flex"
          >
            <AnimatePresence mode="wait">
              <ThreeDCard key={selectedPillar.id} className="w-full p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full bg-white/5 border border-white/10 text-studio-emerald">
                      {selectedPillar.stats}
                    </span>
                    <selectedPillar.icon size={24} className={selectedPillar.color} />
                  </div>

                  <h3 className="font-display text-3xl font-bold text-studio-cream mb-4">
                    {selectedPillar.title}
                  </h3>

                  <p className="text-studio-muted text-base leading-relaxed mb-8">
                    {selectedPillar.desc}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/10">
                  <a
                    href={selectedPillar.href}
                    onClick={(e) => {
                      if (!selectedPillar.isRoute) {
                        e.preventDefault();
                        scrollToSection(selectedPillar.href);
                      }
                    }}
                    className="cinema-btn-solid text-xs py-3 px-6"
                  >
                    Explore {selectedPillar.title}
                  </a>
                  <button
                    onClick={() => scrollToSection("#contact")}
                    className="cinema-btn text-xs py-3 px-6"
                  >
                    Get Quotation
                  </button>
                </div>
              </ThreeDCard>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Marquee Ticker */}
      <div className="relative z-10 border-t border-white/10 overflow-hidden bg-studio-dark/50 py-3">
        <div className="flex whitespace-nowrap" style={{ animation: "marquee 35s linear infinite" }}>
          {[...Array(4)].map((_, i) => (
            <span
              key={i}
              className="font-mono text-xs text-studio-emerald/70 tracking-ultra uppercase mx-0 font-medium"
            >
              {MARQUEE_TEXT}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
