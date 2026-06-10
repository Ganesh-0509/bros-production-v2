import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { staggerContainer, fadeUpVariant } from "../../hooks/useReveal";

const FAQ_ITEMS = [
  {
    question: "What types of brands do you work with?",
    answer:
      "We work with a wide spectrum of brands — from early-stage startups looking to establish their identity to established businesses ready for a creative refresh. Whether you're in fashion, lifestyle, F&B, real estate, or entertainment, our team adapts to your niche and builds content that resonates with your specific audience.",
  },
  {
    question: "How long does a typical production project take?",
    answer:
      "Timelines vary based on the scope of the project. A short-form brand film or reel package typically takes 5–10 business days from shoot to delivery. For larger campaigns or full productions, we plan a detailed timeline together during our onboarding call so you always know what to expect.",
  },
  {
    question: "Do you offer packages that combine marketing and production?",
    answer:
      "Absolutely. One of Bros' biggest advantages is that we house production, digital marketing, design, and print under one roof. We offer bundled packages where we shoot your content and simultaneously run your campaigns — ensuring visual consistency and a faster go-to-market cycle.",
  },
  {
    question: "Can you manage our social media presence end-to-end?",
    answer:
      "Yes. Our digital marketing team handles everything from content strategy and calendar planning to post creation, scheduling, community management, and monthly performance reporting. You stay in the loop without being in the weeds.",
  },
  {
    question: "How do we get started with Bros?",
    answer:
      "Simple — just drop us a message through the Contact section below. We'll set up a free discovery call to understand your brand, goals, and timeline. From there, we'll put together a tailored proposal and get the ball rolling.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="relative bg-cinema-dark py-24 lg:py-36 overflow-hidden"
    >
      <div className="noise-overlay" />

      {/* BG Accent */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          background:
            "radial-gradient(ellipse at center bottom, rgba(58,123,213,0.5) 0%, transparent 65%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-16 text-center"
        >
          <motion.div
            variants={fadeUpVariant}
            className="flex items-center justify-center gap-3 mb-5"
          >
            <div className="gold-line" />
            <span className="section-label">FAQ</span>
            <div className="gold-line" />
          </motion.div>

          <motion.h2 variants={fadeUpVariant} className="section-title mb-4">
            Questions We Get{" "}
            <em className="text-gradient-gold not-italic">All The Time</em>
          </motion.h2>

          <motion.p
            variants={fadeUpVariant}
            className="text-cinema-muted text-base leading-relaxed max-w-2xl mx-auto"
          >
            Everything you need to know before working with us. Can't find your
            answer? Just reach out — we're always happy to chat.
          </motion.p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col gap-3"
        >
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                variants={fadeUpVariant}
                className={`rounded-lg border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "border-cinema-gold/40 bg-cinema-card"
                    : "border-cinema-border bg-cinema-card/50"
                }`}
              >
                {/* Question Row */}
                <button
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left group cursor-pointer"
                >
                  <span
                    className={`font-display text-base md:text-lg font-medium transition-colors duration-300 ${
                      isOpen ? "text-cinema-cream" : "text-cinema-cream/80"
                    }`}
                  >
                    {item.question}
                  </span>

                  {/* +/× Toggle Icon */}
                  <span
                    className={`shrink-0 w-8 h-8 flex items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "border-cinema-gold/60 bg-cinema-gold/10 text-cinema-gold rotate-45"
                        : "border-cinema-border text-cinema-muted group-hover:border-cinema-gold/40 group-hover:text-cinema-gold"
                    }`}
                    aria-hidden="true"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      className="transition-transform duration-300"
                    >
                      <line
                        x1="7"
                        y1="1"
                        x2="7"
                        y2="13"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <line
                        x1="1"
                        y1="7"
                        x2="13"
                        y2="7"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      {/* Divider */}
                      <div className="mx-6 h-px bg-gradient-to-r from-cinema-gold/0 via-cinema-gold/30 to-cinema-gold/0" />
                      <p className="px-6 pt-4 pb-6 text-cinema-muted text-sm md:text-base leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-cinema-muted text-base mb-6">
            Still have questions? We'd love to hear from you.
          </p>
          <a href="#contact" className="cinema-btn-solid">
            Contact Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
