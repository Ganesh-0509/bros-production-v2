import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { staggerContainer, fadeUpVariant } from "../../hooks/useReveal";

const FALLBACK_FAQS = [
  {
    _id: "f1",
    question: "What is BROS Group of Companies?",
    answer:
      "BROS is a creative collective offering production, digital marketing, printing, and fashion solutions. We help brands grow through creativity, innovation, and quality execution.",
  },
  {
    _id: "f2",
    question: "What does BROS Production do?",
    answer:
      "We create ad films, brand videos, social media content, product shoots, and short films. Our team manages the entire production process from concept to final delivery.",
  },
  {
    _id: "f3",
    question: "Do you produce short films?",
    answer:
      "Yes, we produce both original and client-based short films. From scripting to post-production, we bring stories to life with a cinematic approach.",
  },
  {
    _id: "f4",
    question: "How can BROS help my brand?",
    answer:
      "We create impactful content and creative solutions that improve visibility, engagement, and brand recognition. Our goal is to help your brand stand out in a competitive market.",
  },
  {
    _id: "f5",
    question: "What services does Printora offer?",
    answer:
      "Printora provides business cards, posters, flyers, banners, invitations, and other custom print solutions. We focus on quality designs and professional finishes.",
  },
  {
    _id: "f6",
    question: "What kind of clothing do you offer?",
    answer:
      "We offer stylish and comfortable apparel designed for everyday wear. Our collections blend quality, creativity, and modern fashion trends.",
  },
  {
    _id: "f7",
    question: "What makes BROS unique?",
    answer:
      "We bring production, marketing, printing, and fashion together under one roof. This allows us to deliver complete and consistent branding solutions.",
  },
  {
    _id: "f8",
    question: "Who are your clients?",
    answer:
      "We work with businesses, startups, creators, and individuals across different industries. Every project is tailored to suit the client's goals and vision.",
  },
  {
    _id: "f9",
    question: "Do you take custom projects?",
    answer:
      "Yes, every project is customized based on your specific requirements. We work closely with clients to create solutions that fit their needs.",
  },
  {
    _id: "f10",
    question: "Why choose BROS Group of Companies?",
    answer:
      "We combine creativity, quality, and innovation across production, marketing, print, and fashion. With multiple services under one roof, we make branding simpler and more effective.",
  },
];

export default function FAQ({ faqs }) {
  const [openIndex, setOpenIndex] = useState(0);

  // ── Position-based merge for FAQs ────────────────────────────────
  const items = (() => {
    const base = FALLBACK_FAQS.map((item) => ({ ...item }));

    if (faqs && Array.isArray(faqs) && faqs.length > 0) {
      faqs.forEach((sanityFaq, sanityIdx) => {
        const idx = typeof sanityFaq.order === "number" ? sanityFaq.order - 1 : sanityIdx;

        if (idx >= 0 && idx < base.length) {
          base[idx] = {
            ...base[idx],
            ...sanityFaq,
            _id: sanityFaq._id || base[idx]._id,
          };
        } else {
          base.push(sanityFaq);
        }
      });
    }

    return base;
  })();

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
            "radial-gradient(ellipse at center bottom, rgba(212,175,55,0.15) 0%, transparent 65%)",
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
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={item._id || index}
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
                    className={`font-sans font-bold text-base md:text-lg font-medium transition-colors duration-300 ${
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
                        x1="7" y1="1" x2="7" y2="13"
                        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                      />
                      <line
                        x1="1" y1="7" x2="13" y2="7"
                        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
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
