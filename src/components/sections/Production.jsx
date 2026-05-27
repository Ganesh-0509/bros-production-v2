import { useState, useRef, forwardRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlay, FaExpand, FaTimes } from "react-icons/fa";
import {
  staggerContainer,
  fadeUpVariant,
  scaleUpVariant,
} from "../../hooks/useReveal";
import shortFilm1 from "../../assets/images/shortFilm1.jpg";
import shortFilm2 from "../../assets/images/shortFilm2.jpg";
import shortFilm3 from "../../assets/images/shortFilm3.jpg";

const CATEGORIES = ["All", "Short Film", "Ads"];

const CATEGORY_COLORS = {
  "Short Film": "text-red-400 border-red-400/30",
  "Ad Film": "text-blue-400 border-blue-400/30",
  // 'YouTube': 'text-cinema-gold border-cinema-gold/30',
  // 'Poster': 'text-green-400 border-green-400/30',
};

export default function Production({ productions, videoSrc }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxItem, setLightboxItem] = useState(null);
  const videoRef = useRef(null);

  const displayProductions = productions || [
    {
      _id: "p1",
      title: "Anbil Mudikiren | Short film | Chennai tales | Bros Production",
      category: "Short Film",
      description:
        "A Chennai Tales film exploring the fragility of love. Directed by Sujith Babu.",
      tags: ["Short Film", "Drama", "Tamil"],
      thumbnail: shortFilm1,
      link: "https://youtu.be/EkX4EDGtqc0?si=sfVXmGLujvAJqNHH",
    },
    {
      _id: "p2",
      title:
        "Lilly - A tale by Arun | A Lakshith Anand Film | Esemor Productions | Chennai Tales",
      category: "Short Film",
      description:
        "A 60-second cinematic brand reveal commercial crafted for maximum impact.",
      tags: ["Commercial"],
      thumbnail: shortFilm2,
      link: "https://youtu.be/FGtf4mCjJt8?si=UITF5chi16CtMXk_",
    },
    {
      _id: "p3",
      title:
        "Vidai Peravaa | Short Film | Akash | Krisha | Aarit Bala | Lakshith | Esemor Productions",
      category: "YouTube",
      thumbnail: shortFilm3,
      description: "Full-scale YouTube content strategy and video production.",
      tags: ["YouTube", "Campaign"],
      link: "https://youtu.be/H8B30f-jH4Y?si=4yiQujVeoUfmZDIc",
    },
    {
      _id: "p4",
      title:
        "Project #1 Glimpse | Lakshith | Aarit Bala | Ft Akash, Krisha | Esemor Productions",
      category: "Poster",
      description: "Cinematic motion posters designed for digital release.",
      tags: ["Poster", "Design"],
      thumbnail: shortFilm1,
      link: "https://youtu.be/dqjzzPG46FU?si=GpMzZajBhgvrCGP2",
    },
  ];

  const filtered =
    activeCategory === "All"
      ? displayProductions
      : displayProductions.filter((p) => p.category === activeCategory);

  return (
    <section
      id="production"
      className="relative bg-cinema-black py-24 lg:py-36 overflow-hidden"
    >
      <div className="noise-overlay" />

      {/* ── Optional: Video Background Strip ── */}
      {videoSrc && (
        <div className="relative w-full h-[40vh] md:h-[50vh] mb-20 overflow-hidden">
          <video
            ref={videoRef}
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-cinema-black via-transparent to-cinema-black" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="section-label mb-3">Behind The Lens</p>
              <p className="font-display text-3xl md:text-5xl text-cinema-cream font-light">
                Every Frame, A Story
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-16"
        >
          <motion.div
            variants={fadeUpVariant}
            className="flex items-center gap-3 mb-5"
          >
            <div className="gold-line" />
            <span className="section-label">Production</span>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <motion.h2 variants={fadeUpVariant} className="section-title">
              Our <em className="text-gradient-gold not-italic">Cinematic</em>{" "}
              Work
            </motion.h2>
            <motion.p
              variants={fadeUpVariant}
              className="text-cinema-muted text-base leading-relaxed self-end lg:text-lg"
            >
              From short films to viral ad campaigns — every project is a
              testament to our commitment to cinematic excellence and
              storytelling craft.
            </motion.p>
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap gap-2 mb-12"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-mono text-[11px] tracking-cinematic uppercase px-5 py-2 border transition-all duration-300 ${
                activeCategory === cat
                  ? "border-cinema-gold bg-cinema-gold text-cinema-black"
                  : "border-cinema-border text-cinema-muted hover:border-cinema-gold/50 hover:text-cinema-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Productions Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <ProductionCard
                key={item._id}
                item={item}
                index={i}
                onExpand={() => setLightboxItem(item)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Work Process Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-4 gap-px bg-cinema-border border border-cinema-border"
        >
          {[
            {
              step: "01",
              title: "Concept",
              desc: "Deep-dive into your vision and craft a compelling creative concept.",
            },
            {
              step: "02",
              title: "Pre-Production",
              desc: "Scriptwriting, storyboarding, casting, and location scouting.",
            },
            {
              step: "03",
              title: "Production",
              desc: "Cinematic shooting with professional crew and equipment.",
            },
            {
              step: "04",
              title: "Post & Deliver",
              desc: "Expert editing, color grading, sound design, and delivery.",
            },
          ].map((phase) => (
            <div
              key={phase.step}
              className="bg-cinema-black p-8 group hover:bg-cinema-card transition-colors duration-300"
            >
              <p className="font-mono text-4xl text-cinema-gold/20 mb-4 group-hover:text-cinema-gold/40 transition-colors duration-300">
                {phase.step}
              </p>
              <p className="font-display text-xl text-cinema-cream font-light mb-2">
                {phase.title}
              </p>
              <p className="text-cinema-muted text-sm leading-relaxed">
                {phase.desc}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-cinema-black/95 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-2xl w-full bg-cinema-card border border-cinema-border p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 text-cinema-muted hover:text-cinema-cream transition-colors"
              >
                <FaTimes />
              </button>
              <div className="aspect-video bg-cinema-dark flex items-center justify-center mb-6 border border-cinema-border">
                {lightboxItem.thumbnail ? (
                  <img
                    src={lightboxItem.thumbnail}
                    alt={lightboxItem.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center">
                    <FaPlay className="text-cinema-gold/40 text-3xl mb-2 mx-auto" />
                    <p className="font-mono text-[11px] text-cinema-border">
                      PREVIEW NOT AVAILABLE
                    </p>
                  </div>
                )}
              </div>
              <div className="mb-2 flex items-center gap-2">
                <span
                  className={`font-mono text-[10px] tracking-cinematic uppercase border px-2 py-0.5 ${CATEGORY_COLORS[lightboxItem.category] || "text-cinema-gold border-cinema-gold/30"}`}
                >
                  {lightboxItem.category}
                </span>
              </div>
              <h3 className="font-display text-2xl text-cinema-cream mb-3">
                {lightboxItem.title}
              </h3>
              <p className="text-cinema-muted text-sm leading-relaxed mb-6">
                {lightboxItem.description}
              </p>
              {lightboxItem.link && (
                <a
                  href={lightboxItem.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cinema-btn"
                >
                  <FaPlay size={10} /> Watch on YouTube
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

const ProductionCard = forwardRef(function ProductionCard(
  { item, index, onExpand },
  ref,
) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative bg-cinema-card border border-cinema-border hover:border-cinema-gold/40 transition-all duration-400 overflow-hidden cursor-pointer"
      onClick={onExpand}
    >
      {/* Thumbnail */}
      <div className="aspect-video bg-cinema-dark flex items-center justify-center relative overflow-hidden">
        {item.thumbnail ? (
          <img
            src={item.thumbnail}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cinema-card to-cinema-dark">
            <div className="text-center">
              <FaPlay className="text-cinema-gold/30 text-2xl mb-2 mx-auto group-hover:text-cinema-gold/60 transition-colors duration-300" />
              <p className="font-mono text-[10px] text-cinema-border tracking-cinematic">
                ADD THUMBNAIL
              </p>
            </div>
          </div>
        )}
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-cinema-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-10 h-10 rounded-full border border-cinema-gold flex items-center justify-center">
            <FaExpand size={12} className="text-cinema-gold" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span
            className={`font-mono text-[10px] tracking-cinematic uppercase border px-2 py-0.5 ${CATEGORY_COLORS[item.category] || "text-cinema-gold border-cinema-gold/30"}`}
          >
            {item.category}
          </span>
        </div>
        <h3 className="font-display text-lg text-cinema-cream font-light mb-2 group-hover:text-cinema-gold transition-colors duration-300">
          {item.title}
        </h3>
        <p className="text-cinema-muted text-sm leading-relaxed line-clamp-2">
          {item.description}
        </p>

        {/* Tags */}
        {item.tags && (
          <div className="flex flex-wrap gap-1 mt-3">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] text-cinema-border px-2 py-0.5 bg-cinema-dark"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Gold Line Reveal */}
      <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-cinema-gold group-hover:w-full transition-all duration-500" />
    </motion.div>
  );
});
