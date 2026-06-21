import { useState } from "react";
import { motion } from "framer-motion";
import {
  staggerContainer,
  fadeUpVariant,
  scaleUpVariant,
} from "../../hooks/useReveal";

// Local fallback images for work showcase
import fallbackImg1 from "../../assets/images/sudhas_DM1.png";
import fallbackImg2 from "../../assets/images/sudhas_DM2.png";
import fallbackImg3 from "../../assets/images/sudhas_DM4.png";
import fallbackImg4 from "../../assets/images/lion_DM.png";
import fallbackImg5 from "../../assets/images/sudhas_DM6.png";

const FALLBACK_SHOWCASES = [
  {
    _id: "ms-1",
    title: "Client: Kaviyin Kural",
    src: fallbackImg1,
    description:
      "We delivered a comprehensive branding and compliance suite for Kaviyin Kural, merging mission-driven content with robust legal safeguards. Our team crafted a brand narrative centered on 'Motivation and Devotion.'",
  },
  {
    _id: "ms-2",
    title: "Client: Sudha's Beauty Buzz",
    src: fallbackImg2,
    description:
      "We developed and executed a digital content strategy for Sudha's Beauty Buzz Academy, aligning creative production with the brand's core values of Precision, Artistry, and Professional Certification.",
  },
  {
    _id: "ms-3",
    title: "Client: Life Fitness Studio",
    src: fallbackImg3,
    description:
      "As the dedicated Digital Marketing and Account Managing partner for Life Fitness Studio, we spearheaded a full-scale growth strategy to elevate the brand's market presence.",
  },
  {
    _id: "ms-4",
    title: "Client: Dinerz Den",
    src: fallbackImg4,
    description:
      "We specialize in transforming fragmented identities into cohesive, market-ready brands — architecting the 'Play & Plate' strategy for Dinerz Den.",
  },
  {
    _id: "ms-5",
    title: "Client: Rangaram",
    src: fallbackImg5,
    description:
      "We provided an integrated solution for Rangaram, blending high-level account strategy with creative content production around Pure, Healthy, and Tasty.",
  },
];

const FALLBACK_RESULTS = [
  { metric: "3×", label: "Average Engagement Increase" },
  { metric: "85%", label: "Client Retention Rate" },
  { metric: "200%", label: "Avg. ROI on Ad Campaigns" },
  { metric: "50+", label: "Brands Transformed" },
];

const FALLBACK_TESTIMONIALS = [
  {
    _id: "t1",
    name: "Dhatchayani Sudha",
    role: "Founder",
    company: "Shudha's Beauty Buzz",
    quote:
      "I have been working with your company on Instagram-related services, and from the beginning, your team has provided effective support and professional service. I have seen good improvements in my company over the last two months. Thank you to you and your team for the great work.",
    rating: 5,
  },
  {
    _id: "t2",
    name: "Kavitha Narayanasamy",
    role: "Founder",
    company: "Kaviyin Kural",
    quote:
      "Working with Bros Production was a great experience. Even though they are a young and growing team, their dedication, creativity, and commitment to delivering quality work really stood out. What I appreciated most was their friendly and approachable nature.",
    rating: 5,
  },
  // {
  //   _id: "t3",
  //   name: "Santhosh Raj",
  //   role: "Director",
  //   company: "Chennai Tales",
  //   quote:
  //     "Working with Bros Productions on our short film was seamless. Their production quality rivals what you see in feature films.",
  //   rating: 4,
  // },
];

export default function Marketing({ marketingShowcases, results, testimonials }) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // ── Sanity data with fallbacks ─────────────────────────────────

  // Ordered fallback images matched by position
  const FALLBACK_IMAGES = [fallbackImg1, fallbackImg2, fallbackImg3, fallbackImg4, fallbackImg5];

  // Work images — position-based merge: Sanity overrides only the matching slot.
  // Each marketingShowcase has an `order` field (1-based) that maps to a fallback
  // slot. Un-overridden slots keep their hardcoded image/description intact.
  const displayImages = (() => {
    const base = FALLBACK_SHOWCASES.map((item, idx) => ({
      ...item,
      isLastItem: idx === FALLBACK_SHOWCASES.length - 1,
    }));

    if (marketingShowcases && Array.isArray(marketingShowcases) && marketingShowcases.length) {
      marketingShowcases.forEach((item, sanityIdx) => {
        const idx =
          typeof item.order === "number" ? item.order - 1 : sanityIdx;

        if (idx >= 0 && idx < base.length) {
          base[idx] = {
            ...base[idx],
            ...item,
            _id: item._id || base[idx]._id,
            // Use Sanity image if uploaded, else keep fallback image for that slot
            src: item.src || item.image || base[idx].src,
            isLastItem: idx === base.length - 1,
          };
        } else {
          // Extra showcase beyond the 5 fallback slots — append it
          base.push({
            ...item,
            src: item.src || item.image || FALLBACK_IMAGES[sanityIdx] || fallbackImg1,
            isLastItem: false,
          });
        }
      });
    }

    return base;
  })();


  // Result stats — position-based merge
  const displayResults = (() => {
    const base = FALLBACK_RESULTS.map((r) => ({ ...r }));

    if (results && Array.isArray(results) && results.length > 0) {
      results.forEach((sanityResult, sanityIdx) => {
        // Results don't have explicit order usually, so we map by index
        if (sanityIdx < base.length) {
          base[sanityIdx] = {
            ...base[sanityIdx],
            ...sanityResult,
          };
        } else {
          base.push(sanityResult);
        }
      });
    }

    return base;
  })();

  // Testimonials — position-based merge: Sanity overrides only the matching slot.
  const displayTestimonials = (() => {
    const base = FALLBACK_TESTIMONIALS.map((t) => ({ ...t }));

    if (testimonials && Array.isArray(testimonials) && testimonials.length > 0) {
      testimonials.forEach((sanityTestimonial, sanityIdx) => {
        const idx =
          typeof sanityTestimonial.order === "number" ? sanityTestimonial.order - 1 : sanityIdx;

        if (idx >= 0 && idx < base.length) {
          base[idx] = {
            ...base[idx],
            ...sanityTestimonial,
            _id: sanityTestimonial._id || base[idx]._id,
          };
        } else {
          base.push(sanityTestimonial);
        }
      });
    }

    return base;
  })();

  const t = displayTestimonials[activeTestimonial] || displayTestimonials[0];

  return (
    <section
      id="marketing"
      className="relative bg-cinema-dark py-24 lg:py-36 overflow-hidden"
    >
      <div className="noise-overlay" />

      {/* BG Accent */}
      <div
        className="absolute left-0 bottom-0 w-1/2 h-1/2 opacity-5"
        style={{
          background:
            "radial-gradient(ellipse at left bottom, rgba(200,169,110,0.6) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-20"
        >
          <motion.div
            variants={fadeUpVariant}
            className="flex items-center gap-3 mb-5"
          >
            <div className="gold-line" />
            <span className="section-label">Digital Marketing</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <motion.h2 variants={fadeUpVariant} className="section-title">
              We Make Brands{" "}
              <em className="text-gradient-gold not-italic">Impossible</em> to
              Ignore
            </motion.h2>
            <motion.p
              variants={fadeUpVariant}
              className="text-cinema-muted text-base leading-relaxed self-end lg:text-lg"
            >
              From social media to full-scale campaigns, we build data-driven
              strategies wrapped in premium creative execution that turns
              audiences into loyal communities.
            </motion.p>
          </div>
        </motion.div>

        {/* Work Images Grid — from Sanity */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
        >
          {displayImages.map((item) => (
            <motion.div
              key={item._id}
              variants={scaleUpVariant}
              className="relative group rounded-lg overflow-hidden"
            >
              <div className="w-full aspect-square">
                <img
                  src={item.src}
                  alt={item.title}
                  className={`w-full h-full transform group-hover:scale-105 transition-transform duration-500 ${
                    item.isLastItem
                      ? "object-contain bg-white p-4"
                      : "object-cover"
                  }`}
                />
              </div>

              {/* subtle dark overlay */}
              <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Hover detail card */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-cinema-card/60 border border-cinema-gold/30 backdrop-blur-lg rounded-lg p-4 max-w-xs text-center pointer-events-auto">
                  <h4 className="text-cinema-gold font-medium text-lg mb-2">
                    {item.title}
                  </h4>
                  <p className="text-cinema-cream text-sm">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Results Section — from Sanity */}
        <div className="mb-24">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-10"
          >
            <motion.div
              variants={fadeUpVariant}
              className="flex items-center gap-3"
            >
              <div className="gold-line" />
              <span className="section-label">Results That Speak</span>
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {displayResults.map((item, i) => (
              <motion.div
                key={i}
                variants={scaleUpVariant}
                className="relative p-8 border border-cinema-border hover:border-cinema-gold/50 transition-colors duration-300 text-center group"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-cinema-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <p className="font-display text-4xl md:text-5xl text-gradient-gold font-light mb-3">
                  {item.metric}
                </p>
                <p className="font-mono text-[11px] text-cinema-muted tracking-cinematic uppercase leading-relaxed">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Testimonials — from Sanity */}
        <div>
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-10"
          >
            <div className="gold-line" />
            <span className="section-label">Client Reviews</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-cinema-border"
          >
            {/* Quote Panel */}
            <div className="lg:col-span-2 bg-cinema-card p-10 lg:p-14 relative">
              <span className="absolute top-6 left-8 font-display text-8xl text-cinema-gold/10 leading-none select-none">
                "
              </span>
              <div className="relative">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating || 5)].map((_, i) => (
                    <span key={i} className="text-cinema-gold text-sm">
                      ★
                    </span>
                  ))}
                </div>
                <motion.p
                  key={t._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="font-display text-2xl md:text-3xl text-cinema-cream font-light italic leading-relaxed mb-8"
                >
                  "{t.quote}"
                </motion.p>
                <div>
                  <p className="text-cinema-cream font-medium">{t.name}</p>
                  <p className="font-mono text-[11px] text-cinema-gold tracking-cinematic">
                    {t.role} — {t.company}
                  </p>
                </div>
              </div>
            </div>

            {/* Selector Panel */}
            <div className="bg-cinema-dark flex flex-col">
              {displayTestimonials.map((testimonial, i) => (
                <button
                  key={testimonial._id || i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`flex-1 p-6 text-left border-b border-cinema-border last:border-b-0 transition-all duration-300 ${
                    i === activeTestimonial
                      ? "bg-cinema-card border-l-2 border-l-cinema-gold"
                      : "hover:bg-cinema-card/50"
                  }`}
                >
                  <p
                    className={`font-medium text-sm mb-1 transition-colors duration-300 ${
                      i === activeTestimonial
                        ? "text-cinema-cream"
                        : "text-cinema-muted"
                    }`}
                  >
                    {testimonial.name}
                  </p>
                  <p className="font-mono text-[10px] text-cinema-gold/60 tracking-cinematic uppercase">
                    {testimonial.company}
                  </p>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
