import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  staggerContainer,
  fadeUpVariant,
  scaleUpVariant,
} from "../../hooks/useReveal";
import brosClothing from "../../assets/images/bros_clothing_logo.jpeg";
import brosDigitalMarketting from "../../assets/images/bros_production_logo.jpeg";
import brosProductions_lens from "../../assets/images/bros_production_logo.jpeg";
import brosPrintora from "../../assets/images/Bros_Printora_Logo.png";

export default function OtherServices() {
  const cards = [
    {
      id: "bros-digital-marketing",
      title: "Bros Digital Marketing",
      img: brosDigitalMarketting,
    },
    { id: "bros-clothings", title: "Bros Clothings", img: brosClothing },
    { id: "bros-printos", title: "Bros Printora", img: brosPrintora },
    {
      id: "bros-production",
      title: "Bros Production",
      img: brosProductions_lens,
    },
  ];

  return (
    <section
      id="other-services"
      className="relative bg-cinema-black py-20 lg:py-28 overflow-hidden"
    >
      <div className="noise-overlay" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-12 text-center"
        >
          <motion.div
            variants={fadeUpVariant}
            className="flex items-center justify-center gap-3 mb-5"
          >
            <div className="gold-line" />
            <span className="section-label">We Are Bro Companies</span>
            <div className="gold-line" />
          </motion.div>

          <motion.h2 variants={fadeUpVariant} className="section-title">
            Explore <em className="text-gradient-gold not-italic">Our</em>{" "}
            Services
          </motion.h2>

          <motion.p
            variants={fadeUpVariant}
            className="max-w-2xl mx-auto mt-4 text-cinema-muted"
          >
            Click any card to know more about that service.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {cards.map((c) => (
            <motion.div key={c.id} variants={scaleUpVariant}>
              <Link
                to={
                  c.id === "bros-printos"
                    ? "/printora"
                    : c.id === "bros-digital-marketing"
                    ? "/digital-marketing"
                    : c.id === "bros-clothings"
                    ? "/clothing"
                    : `/services/${c.id}`
                }
                className="group block bg-cinema-card border border-cinema-border hover:border-cinema-gold/40 transition-all duration-300 overflow-hidden"
              >
                <div className="aspect-video bg-cinema-dark overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-lg text-cinema-cream font-light group-hover:text-cinema-gold transition-colors">
                    {c.title}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
