import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { staggerContainer, fadeUpVariant } from "../../hooks/useReveal";

const FALLBACK_FAQS = [
  {
    _id: "f1",
    question: "What is BROS Group of Companies?",
    answer:
      "BROS is a creative collective unifying 4 powerhouses: Film Production, Digital Marketing, Clothing, and Printora. We deliver end-to-end creative solutions under one roof.",
  },
  {
    _id: "f2",
    question: "What does BROS Production specialize in?",
    answer:
      "We produce commercial ad films, short films, brand reels, product shoots, and music videos with cinema-grade camera work and post-production.",
  },
  {
    _id: "f3",
    question: "How does BROS Digital Marketing grow brands?",
    answer:
      "We engineer performance ad campaigns across Meta & Google, manage viral short-form video pipelines, and optimize SEO for high conversion.",
  },
  {
    _id: "f4",
    question: "What items does Bros Printora manufacture?",
    answer:
      "Printora delivers high-definition business cards, luxury wall posters, polaroid prints, event banners, and custom corporate collateral.",
  },
  {
    _id: "f5",
    question: "Can I order custom merchandise from Bros Clothing?",
    answer:
      "Yes, we design and produce oversized streetwear tees, hoodies, jackets, and corporate uniforms tailored with high-gsm premium fabrics.",
  },
];

export default function FAQ({ faqs }) {
  const [openIndex, setOpenIndex] = useState(0);

  const items = faqs && Array.isArray(faqs) && faqs.length > 0 ? faqs : FALLBACK_FAQS;

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative bg-studio-black py-24 lg:py-36 overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-96 h-96 bg-studio-emerald/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-16 text-center"
        >
          <motion.div variants={fadeUpVariant} className="flex items-center justify-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="section-label">Frequently Asked Questions</span>
            <div className="gold-line" />
          </motion.div>
          <motion.h2 variants={fadeUpVariant} className="section-title mb-4">
            Got Questions? <span className="text-gradient-emerald">We Have Answers</span>
          </motion.h2>
          <motion.p variants={fadeUpVariant} className="text-studio-muted text-base leading-relaxed max-w-xl mx-auto">
            Everything you need to know about working with Bros Companies across Production, Marketing, Clothing, and Printing.
          </motion.p>
        </motion.div>

        {/* Accordion List */}
        <div className="flex flex-col gap-4">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={item._id || index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06, duration: 0.5 }}
                className={`glass-card overflow-hidden transition-all duration-300 ${
                  isOpen ? "border-studio-emerald/50 bg-studio-card" : "border-white/5 hover:border-white/20"
                }`}
              >
                <button
                  onClick={() => toggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left cursor-pointer"
                >
                  <span className={`font-display text-lg font-bold transition-colors ${isOpen ? "text-studio-emerald" : "text-studio-cream"}`}>
                    {item.question}
                  </span>

                  <span
                    className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono text-sm transition-transform duration-300 ${
                      isOpen
                        ? "border-studio-emerald bg-studio-emerald text-studio-black rotate-45"
                        : "border-white/10 text-studio-muted"
                    }`}
                  >
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                    >
                      <div className="px-6 pb-6 pt-2 text-studio-muted text-sm sm:text-base leading-relaxed border-t border-white/5">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
