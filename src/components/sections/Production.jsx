import { useState, forwardRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlay, FaExpand, FaXmark } from "react-icons/fa6";
import ThreeDCard from "../ui/ThreeDCard";
import { staggerContainer, fadeUpVariant } from "../../hooks/useReveal";

const CATEGORY_FILTERS = [
  "All",
  "Ad Films",
  "Short Films",
  "Brand Shoot",
  "Post Production",
];

const FALLBACK_PRODUCTIONS = [
  {
    _id: "p1",
    title: "Commercial Brand Film",
    category: "Ad Films",
    description: "High-impact commercial video production crafted for TV & digital media campaigns.",
    link: "https://www.youtube.com/@brosproductionn",
    tags: ["Cinematography", "Color Grading"],
  },
  {
    _id: "p2",
    title: "Original Short Film",
    category: "Short Films",
    description: "Narrative storytelling bringing original cinematic concepts to life.",
    link: "https://www.youtube.com/@brosproductionn",
    tags: ["Direction", "Screenplay"],
  },
  {
    _id: "p3",
    title: "Fashion & Product Showcase",
    category: "Brand Shoot",
    description: "Creative apparel and commercial product shoot with studio lighting.",
    link: "https://www.youtube.com/@brosproductionn",
    tags: ["Studio Shoot", "Styling"],
  },
];

export default function Production({ productions }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxItem, setLightboxItem] = useState(null);

  const items = productions && Array.isArray(productions) && productions.length > 0
    ? productions
    : FALLBACK_PRODUCTIONS;

  const filteredItems = activeCategory === "All"
    ? items
    : items.filter((item) => item.category === activeCategory);

  return (
    <section id="production" className="relative bg-studio-dark py-24 lg:py-36 overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-red-600/10 blur-[160px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-14 text-center max-w-3xl mx-auto"
        >
          <motion.div variants={fadeUpVariant} className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="section-label">Bros Production House</span>
            <div className="gold-line" />
          </motion.div>
          <motion.h2 variants={fadeUpVariant} className="section-title mb-4">
            Cinematic <span className="text-gradient-emerald">Storytelling</span> & Film
          </motion.h2>
          <motion.p variants={fadeUpVariant} className="text-studio-muted text-base leading-relaxed">
            From original short films to commercial ad shoots, we deliver high-end cinematography, direction, and post-production.
          </motion.p>
        </motion.div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          {CATEGORY_FILTERS.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-mono text-xs tracking-wider uppercase px-5 py-2.5 rounded-full border transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-studio-emerald text-studio-black border-studio-emerald font-bold shadow-lg"
                  : "bg-studio-card/60 text-studio-muted border-white/10 hover:border-white/20 hover:text-studio-cream"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item._id || index}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <ThreeDCard className="p-6 flex flex-col justify-between h-full group">
                  <div>
                    <div className="aspect-video bg-studio-black rounded-xl overflow-hidden relative mb-5 border border-white/10 flex items-center justify-center">
                      {item.thumbnail ? (
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <div className="text-center p-4">
                          <FaPlay className="text-studio-emerald/40 text-3xl mb-2 mx-auto group-hover:scale-110 transition-transform duration-300" />
                          <p className="font-mono text-[10px] text-studio-muted uppercase">Film Reel Preview</p>
                        </div>
                      )}
                      <div
                        onClick={() => setLightboxItem(item)}
                        className="absolute inset-0 bg-studio-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer"
                      >
                        <div className="w-12 h-12 rounded-full bg-studio-emerald text-studio-black flex items-center justify-center shadow-lg">
                          <FaExpand size={14} />
                        </div>
                      </div>
                    </div>

                    <span className="font-mono text-[11px] text-studio-emerald uppercase tracking-wider font-semibold block mb-2">
                      {item.category}
                    </span>
                    <h3 className="font-display text-xl font-bold text-studio-cream mb-3 group-hover:text-studio-emerald transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-studio-muted text-sm leading-relaxed mb-6 line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      onClick={() => setLightboxItem(item)}
                      className="font-mono text-xs text-studio-emerald hover:underline font-semibold"
                    >
                      Watch Project Details →
                    </button>
                  </div>
                </ThreeDCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-studio-black/90 backdrop-blur-2xl flex items-center justify-center p-4 md:p-8"
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card max-w-3xl w-full p-6 md:p-8 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-studio-cream hover:bg-white/10"
              >
                <FaXmark size={18} />
              </button>

              <span className="font-mono text-xs text-studio-emerald uppercase tracking-wider block mb-2 font-semibold">
                {lightboxItem.category}
              </span>
              <h3 className="font-display text-3xl font-extrabold text-studio-cream mb-4">
                {lightboxItem.title}
              </h3>
              <p className="text-studio-muted text-base leading-relaxed mb-8">
                {lightboxItem.description}
              </p>

              {lightboxItem.link && (
                <a
                  href={lightboxItem.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cinema-btn-solid text-xs py-3 px-6"
                >
                  <FaPlay size={10} /> Watch Video Channel
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
