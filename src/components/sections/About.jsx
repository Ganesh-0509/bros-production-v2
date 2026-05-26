import { motion } from "framer-motion";
import {
  useReveal,
  staggerContainer,
  fadeUpVariant,
  slideLeftVariant,
} from "../../hooks/useReveal";
import lakshitProfile from "../../assets/images/lakshit_profile.png";

export default function About({ data }) {
  const { ref: sectionRef, inView: sectionInView } = useReveal();
  const { ref: statsRef, inView: statsInView } = useReveal();

  const title = data?.title || "We Are Bros Productions";
  const subtitle = data?.subtitle || "Storytellers. Strategists. Creators.";
  const description =
    data?.description ||
    "A dynamic marketing and branding company dedicated to transforming ideas into impactful brand experiences. We specialize in building strong brand identities, creative marketing campaigns, and powerful digital strategies that connect businesses with their audience in meaningful ways.";
  const founderName = data?.founderName || "Lakshith Anand";
  const founderRole = data?.founderRole || "Founder & CEO";
  const founderBio =
    data?.founderBio ||
    "With a vision to bridge creativity and commerce, Lakshith built Bros Productions to be a one-stop destination for brands seeking authentic storytelling and measurable results.";
  const stats = data?.stats || [
    { value: "50+", label: "Projects Delivered" },
    { value: "30+", label: "Happy Clients" },
    { value: "5+", label: "Short Films" },
    { value: "3", label: "Years of Excellence" },
  ];

  return (
    <section
      id="about"
      className="relative bg-cinema-black py-24 lg:py-36 overflow-hidden"
    >
      <div className="noise-overlay" />

      {/* Background accent */}
      <div
        className="absolute right-0 top-0 w-1/2 h-full opacity-5"
        style={{
          background:
            "radial-gradient(ellipse at right center, rgba(200,169,110,0.5) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Top Label */}
        <motion.div
          ref={sectionRef}
          variants={staggerContainer}
          initial="hidden"
          animate={sectionInView ? "visible" : "hidden"}
          className="mb-20"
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
              <p className="font-georgia text-xl text-cinema-gold/80 italic font-light">
                {subtitle}
              </p>
            </motion.div>

            <motion.p
              variants={fadeUpVariant}
              className="text-cinema-muted text-base leading-relaxed lg:text-lg"
            >
              {description}
            </motion.p>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="w-full h-px bg-cinema-border mb-20" />

        {/* Founder + Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20 items-center mb-24">
          {/* Founder Card */}
          <motion.div
            variants={slideLeftVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-2"
          >
            <div className="relative">
              {/* Founder image placeholder */}
              <div className="relative aspect-[3/4] bg-cinema-card border border-cinema-border overflow-hidden">
                {data?.founderImage ? (
                  <img
                    src={data?.founderImage || lakshitProfile}
                    alt={founderName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-gradient-to-b from-cinema-card to-cinema-dark">
                    {/* Placeholder silhouette */}
                    <div className="w-24 h-24 rounded-full border border-cinema-gold/30 flex items-center justify-center">
                      <span className="font-display text-3xl text-cinema-gold/40">
                        LA
                      </span>
                    </div>
                    <div className="text-center">
                      <p className="font-mono text-[10px] text-cinema-muted tracking-cinematic">
                        FOUNDER PHOTO
                      </p>
                      <p className="font-mono text-[10px] text-cinema-border tracking-cinematic">
                        REPLACE VIA CMS
                      </p>
                    </div>
                  </div>
                )}
                {/* Gold corner accent */}
                <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-cinema-gold/60" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b border-l border-cinema-gold/60" />
              </div>

              {/* Name Tag */}
              <div className="absolute -bottom-6 left-6 right-6 bg-cinema-black border border-cinema-border px-5 py-4">
                <p className="font-display text-xl text-cinema-cream">
                  {founderName}
                </p>
                <p className="font-mono text-[11px] text-cinema-gold tracking-cinematic uppercase">
                  {founderRole}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Vision/Mission Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="lg:col-span-3 mt-8 lg:mt-0"
          >
            <motion.div variants={fadeUpVariant} className="mb-8">
              <p className="section-label mb-3">Our Vision</p>
              <p className="font-display text-2xl md:text-3xl font-light text-cinema-cream italic leading-snug">
                "To become a leading creative powerhouse that transforms brands
                into unforgettable experiences."
              </p>
            </motion.div>

            <motion.div
              variants={fadeUpVariant}
              className="w-full h-px bg-cinema-border my-8"
            />

            <motion.div variants={fadeUpVariant} className="mb-8">
              <p className="section-label mb-3">Our Mission</p>
              <p className="text-cinema-muted leading-relaxed">{founderBio}</p>
            </motion.div>

            <motion.div variants={fadeUpVariant} className="mb-8">
              <p className="section-label mb-3">Our Advantages</p>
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
                  <div key={item.title} className="flex gap-3">
                    <div className="mt-1 w-1 h-1 rounded-full bg-cinema-gold flex-shrink-0 mt-2" />
                    <div>
                      <p className="text-cinema-cream text-sm font-medium mb-1">
                        {item.title}
                      </p>
                      <p className="text-cinema-muted text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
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
          className="grid grid-cols-2 md:grid-cols-4 border border-cinema-border"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUpVariant}
              className={`p-8 text-center ${i < stats.length - 1 ? "border-r border-cinema-border" : ""}`}
            >
              <p className="font-display text-5xl md:text-6xl text-gradient-gold font-light mb-2">
                {stat.value}
              </p>
              <p className="font-mono text-[11px] text-cinema-muted tracking-cinematic uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
