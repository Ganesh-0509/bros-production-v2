import { motion } from "framer-motion";
import {
  useReveal,
  staggerContainer,
  fadeUpVariant,
  slideLeftVariant,
} from "../../hooks/useReveal";
import lakshitProfileFallback from "../../assets/images/lakshit_profile.png";
import MarqueeTicker from "../ui/MarqueeTicker";

const FALLBACK_STATS = [
  { value: "50+", label: "Projects Delivered" },
  { value: "35+", label: "Happy Clients" },
  { value: "5+", label: "Short Films" },
  { value: "1+", label: "Years of Excellence" },
];

export default function About({ data }) {
  const { ref: sectionRef, inView: sectionInView } = useReveal();
  const { ref: statsRef, inView: statsInView } = useReveal();

  const founderImage = data?.founderImage || lakshitProfileFallback;
  const subtitle = data?.subtitle || "Storytellers. Strategists. Creators.";
  const founderBio =
    data?.founderBio ||
    "With a vision to bridge creativity and commerce, Lakshith built Bros Companies to be a one-stop destination for brands seeking authentic storytelling and measurable results.";
  const stats =
    data?.stats && Array.isArray(data.stats) && data.stats.length > 0
      ? data.stats
      : FALLBACK_STATS;

  const title = "We Are Bros Companies";
  const founderName = "Lakshith Anand";
  const founderRole = "Founder & CEO";

  return (
    <section
      id="about"
      className="relative bg-studio-canvas py-20 lg:py-28 overflow-hidden"
    >
      {/* Infinite Scrolling Marquee Ticker */}
      <MarqueeTicker />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Top Label & Header */}
        <motion.div
          ref={sectionRef}
          variants={staggerContainer}
          initial="hidden"
          animate={sectionInView ? "visible" : "hidden"}
          className="mb-16"
        >
          <motion.div
            variants={fadeUpVariant}
            className="flex items-center gap-3 mb-5"
          >
            <div className="gold-line" />
            <span className="section-label">About Us</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <motion.div variants={fadeUpVariant}>
              <h2 className="section-title mb-4">
                {title.split(" ").slice(0, 3).join(" ")}{" "}
                <em className="text-gradient-gold not-italic">
                  {title.split(" ").slice(3).join(" ")}
                </em>
              </h2>
              <p className="font-display text-xl text-amber-400/90 italic font-light">
                {subtitle}
              </p>
            </motion.div>

            <motion.p
              variants={fadeUpVariant}
              className="text-zinc-300 text-lg leading-relaxed font-normal"
            >
              Bros Companies is a creative collective bringing together
              production, digital marketing, clothing, and print solutions under
              one vision. We build brands, create experiences, and help
              businesses connect with their audience through creativity,
              strategy, and execution.
            </motion.p>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10 mb-16" />

        {/* Founder + Focal Vision/Mission Container (Equal Height Matching Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20">
          {/* Founder Card - Equal Height Flex Container */}
          <motion.div
            variants={slideLeftVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-5 flex flex-col h-full"
          >
            <div className="relative group flex-1 flex flex-col h-full rounded-3xl bg-studio-card border border-white/15 overflow-hidden shadow-2xl min-h-[520px]">
              <img
                src={founderImage}
                alt={founderName}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />

              {/* Integrated Name Tag Overlay at Bottom */}
              <div className="relative mt-auto p-6 lg:p-8 backdrop-blur-md bg-black/50 border-t border-white/10 z-10">
                <p className="font-display text-2xl lg:text-3xl font-bold text-white mb-1">
                  {founderName}
                </p>
                <p className="font-mono text-xs text-amber-400 tracking-wider uppercase font-semibold">
                  {founderRole}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Focal Vision / Mission & Advantages Container - Matching Height */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-7 glass-lg border border-white/15 rounded-3xl p-6 lg:p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between h-full"
          >
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Our Vision */}
            <motion.div variants={fadeUpVariant} className="mb-5">
              <span className="font-mono text-xs text-amber-400 tracking-widest uppercase font-semibold block mb-2">
                Our Vision
              </span>
              <p className="font-display text-xl lg:text-2xl font-light text-white italic leading-snug">
                "To become a leading creative powerhouse that transforms brands
                into unforgettable experiences."
              </p>
            </motion.div>

            <div className="w-full h-px bg-white/10 my-4" />

            {/* Our Mission */}
            <motion.div variants={fadeUpVariant} className="mb-5">
              <span className="font-mono text-xs text-amber-400 tracking-widest uppercase font-semibold block mb-2">
                Our Mission
              </span>
              <p className="text-white text-base lg:text-lg font-normal leading-relaxed">
                {founderBio}
              </p>
            </motion.div>

            <div className="w-full h-px bg-white/10 my-4" />

            {/* Our Advantages Container Grid */}
            <motion.div variants={fadeUpVariant}>
              <span className="font-mono text-xs text-amber-400 tracking-widest uppercase font-semibold block mb-3">
                Our Advantages
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: "Guaranteed Results",
                    desc: "Data-driven, goal-focused strategies designed to produce real, tangible outcomes.",
                  },
                  {
                    title: "End-to-End Service",
                    desc: "From concept to delivery — we handle every creative and strategic touchpoint.",
                  },
                  {
                    title: "Sustainability First",
                    desc: "Long-term partnerships built on trust, transparency, and consistent excellence.",
                  },
                  {
                    title: "Professional Service",
                    desc: "Clients satisfaction is our benchmark — both online and offline.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/40 hover:bg-white/10 transition-all duration-300 shadow-md"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]" />
                      <p className="text-white text-sm lg:text-base font-bold">
                        {item.title}
                      </p>
                    </div>
                    <p className="text-zinc-300 text-xs lg:text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div
          ref={statsRef}
          variants={staggerContainer}
          initial="hidden"
          animate={statsInView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-4 glass-md rounded-2xl border border-white/10 overflow-hidden shadow-xl"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label || i}
              variants={fadeUpVariant}
              className={`p-8 text-center ${
                i < stats.length - 1 ? "border-r border-white/10" : ""
              }`}
            >
              <p className="font-display text-4xl md:text-6xl text-gradient-gold font-extrabold mb-2">
                {stat.value}
              </p>
              <p className="font-mono text-xs text-zinc-300 tracking-wider uppercase font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
