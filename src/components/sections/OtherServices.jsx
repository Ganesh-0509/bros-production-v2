import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaShirt, FaPrint, FaArrowRight } from "react-icons/fa6";
import ThreeDCard from "../ui/ThreeDCard";
import { staggerContainer, fadeUpVariant } from "../../hooks/useReveal";

import clothingImg from "../../assets/images/bros_clothing_logo.jpeg";
import printoraImg from "../../assets/images/Bros_Printora_Logo.png";

export default function OtherServices() {
  return (
    <section id="services" className="relative bg-studio-dark py-24 lg:py-36 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-purple-600/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-orange-600/10 blur-[150px] pointer-events-none rounded-full" />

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
            <span className="section-label">Fashion & Custom Printing</span>
            <div className="gold-line" />
          </motion.div>
          <motion.h2 variants={fadeUpVariant} className="section-title mb-4">
            Custom Apparel & <span className="text-gradient-emerald">Print Solutions</span>
          </motion.h2>
          <motion.p variants={fadeUpVariant} className="text-studio-muted text-base leading-relaxed">
            Beyond media and marketing, Bros Group delivers custom streetwear collections and precision printing for creators, brands, and businesses.
          </motion.p>
        </motion.div>

        {/* Asymmetric Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Card 1: Bros Clothing (7-col span) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex"
          >
            <ThreeDCard className="w-full p-8 md:p-10 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 font-semibold">
                    Streetwear & Fashion
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
                    <FaShirt size={20} />
                  </div>
                </div>

                <h3 className="font-display text-3xl md:text-4xl font-extrabold text-studio-cream mb-4 group-hover:text-orange-400 transition-colors duration-300">
                  Bros Clothing
                </h3>
                <p className="text-studio-muted text-base leading-relaxed mb-8">
                  Premium streetwear, custom merch production, oversized tees, hoodies, and corporate uniforms crafted with superior textile quality and modern aesthetic cuts.
                </p>

                {/* Feature Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {["Custom Merch", "Oversized Tees", "Hoodies & Jackets", "Uniforms"].map((tag) => (
                    <span key={tag} className="font-mono text-xs text-zinc-300 px-3 py-1 rounded-md bg-white/5 border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <Link to="/clothing" className="cinema-btn-solid text-xs py-3 px-6 inline-flex items-center gap-2">
                  Explore Apparel Line <FaArrowRight size={12} />
                </Link>
                <span className="font-mono text-xs text-studio-muted">Quality Fashion</span>
              </div>
            </ThreeDCard>
          </motion.div>

          {/* Card 2: Bros Printora (5-col span) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex"
          >
            <ThreeDCard className="w-full p-8 md:p-10 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="font-mono text-xs tracking-wider uppercase px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 font-semibold">
                    Printing & Media
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                    <FaPrint size={20} />
                  </div>
                </div>

                <h3 className="font-display text-3xl font-extrabold text-studio-cream mb-4 group-hover:text-purple-400 transition-colors duration-300">
                  Bros Printora
                </h3>
                <p className="text-studio-muted text-base leading-relaxed mb-8">
                  High-definition custom posters, business cards, polaroids, banners, and event print collateral executed with rich color depth.
                </p>

                {/* Feature Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {["Luxury Posters", "Polaroid Prints", "Business Cards", "Flex Banners"].map((tag) => (
                    <span key={tag} className="font-mono text-xs text-zinc-300 px-3 py-1 rounded-md bg-white/5 border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <Link to="/printora" className="cinema-btn text-xs py-3 px-6 inline-flex items-center gap-2">
                  Order Custom Prints <FaArrowRight size={12} />
                </Link>
                <span className="font-mono text-xs text-studio-muted">HD Print House</span>
              </div>
            </ThreeDCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
