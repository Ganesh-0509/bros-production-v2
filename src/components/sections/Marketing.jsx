import { useState } from "react";
import { motion } from "framer-motion";
import {
  staggerContainer,
  fadeUpVariant,
  scaleUpVariant,
} from "../../hooks/useReveal";
import img1 from "../../assets/images/sudhas_DM1.png";
import img2 from "../../assets/images/sudhas_DM2.png";
import img4 from "../../assets/images/sudhas_DM4.png";
import img5 from "../../assets/images/lion_DM.png";
import img6 from "../../assets/images/sudhas_DM6.png";

const SERVICE_ICONS = {
  "Brand Identity": "◈",
  "Social Media Management": "◎",
  "Video Production": "▶",
  "Digital Marketing": "◆",
  "Event Promotion": "◉",
  "Poster & Graphic Design": "▣",
};

export default function Marketing({ services, results, testimonials }) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const displayServices = services || [
    {
      _id: "1",
      title: "Brand Identity",
      icon: "◈",
      description:
        "Logo design, visual identity systems, brand guidelines — everything that makes your brand unforgettable.",
    },
    {
      _id: "2",
      title: "Social Media Management",
      icon: "◎",
      description:
        "Strategic content creation, scheduling, and community management across all major platforms.",
    },
    {
      _id: "3",
      title: "Video Production",
      icon: "▶",
      description:
        "From concept to final cut — ads, reels, corporate films, and cinematic short films.",
    },
    {
      _id: "4",
      title: "Digital Marketing",
      icon: "◆",
      description:
        "Data-driven paid campaigns, SEO, and growth strategies that deliver measurable ROI.",
    },
    {
      _id: "5",
      title: "Event Promotion",
      icon: "◉",
      description:
        "Full-scale event marketing, coverage, and digital amplification for maximum reach.",
    },
    {
      _id: "6",
      title: "Poster & Graphic Design",
      icon: "▣",
      description:
        "Print and digital design that captures attention and communicates your message.",
    },
  ];

  const displayResults = results || [
    { metric: "3×", label: "Average Engagement Increase" },
    { metric: "85%", label: "Client Retention Rate" },
    { metric: "200%", label: "Avg. ROI on Ad Campaigns" },
    { metric: "50+", label: "Brands Transformed" },
  ];

  const displayTestimonials = testimonials || [
    {
      _id: "t1",
      name: "Dhatchayani Sudha",
      role: "Founder",
      company: "Shudhas Beauty",
      quote:
        "I have been working with your company on Instagram-related services, and from the beginning, your team has provided effective support and professional service. I have seen good improvements in my company over the last two months. Thank you to you and your team for the great work. I appreciate your support and look forward to continuing to work with you.",
      rating: 5,
    },
    {
      _id: "t2",
      name: "Kavitha Narayanasamy",
      role: "Founder",
      company: "Kaviyin Kural",
      quote:
        "Working with Bros Production was a great experience. Even though they are a young and growing team, their dedication, creativity, and commitment to delivering quality work really stood out. What I appreciated most was their friendly and approachable nature—they made the entire process comfortable and collaborative rather than feeling like a typical client-agency relationship.The team was always open to ideas, quick to respond, and genuinely invested in helping me grow. Their enthusiasm and willingness to learn and adapt are some of their biggest strengths.As they continue to grow, adding more detailed performance insights and analytics reports could make their service even stronger. Overall, it was a positive experience, and I look forward to seeing Bros Production achieve even greater success in the future.",
      rating: 5,
    },
    {
      _id: "t3",
      name: "Santhosh Raj",
      role: "Director",
      company: "Chennai Tales",
      quote:
        "Working with Bros Productions on our short film was seamless. Their production quality rivals what you see in feature films.",
      rating: 4,
    },
  ];

  const t = displayTestimonials[activeTestimonial];

  const displayImages = [
    {
      _id: "img1",
      src: img1,
      title: "Client: Kaviyin Kural",
      description:
        "We delivered a comprehensive branding and compliance suite for Kaviyin Kural, merging mission-driven content with robust legal safeguards. Our team crafted a brand narrative centered on 'Motivation and Devotion,' while simultaneously providing specialized legal advising to protect intellectual property and ensure regulatory compliance within the digital space. By integrating sophisticated feminine iconography with a secure legal framework, we established an authoritative platform designed to inspire and empower with total peace of mind.",
    },
    {
      _id: "img2",
      src: img2,
      title: "Client: Sudha's Beauty Buzz",
      description:
        "We developed and executed a digital content strategy for Sudha’s Beauty Buzz Academy, aligning creative production with the brand’s core values of Precision, Artistry, and Professional Certification. Through premium storytelling and skill-focused content highlighting haircutting, scalp care, and chemical treatments, we strengthened the academy’s online presence and positioned its Professional Hair Dressing Course as a leading choice for aspiring beauty professionals.",
    },
    {
      _id: "img3",
      src: img4,
      title: "Client: Life Fitness Studio",
      description:
        "As the dedicated Digital Marketing and Account Managing partner for Life Fitness Studio, we spearheaded a ful-scale growth strategy to elevate the brand's market presence. Our role involved orchestrating highimpact digital campaigns while managing the client’s long-term brand equity and community engagement. By aligning 'Start Living' messaging with targeted performance marketing, we successfuly bridged the gap between fitness lifestyle storyteling and lead generation, ensuring a consistent and highenergy digital identity that drives studio footfa l.",
    },
    {
      _id: "img4",
      src: img5,
      title: "Client: Dinerz Den",
      description:
        "We specialize in transforming fragmented identities into cohesive, market-ready brands. Whether it’s architecting the 'Play & Plate' strategy for Dinerz Den or curating cinematic digital footprints for high-profile talent, we serve as the tactical backbone that turns creative vision into business growth.",
    },
    {
      _id: "img5",
      src: img6,
      title: "Client: Rangaram",
      description:
        "We provided an integrated solution for Rangaram, blending high-level account strategy with creative content production. By centering the narrative on the brand’s core pillars—Pure, Healthy, and Tasty—we developed a cohesive digital voice that bridges the gap between business objectives and consumer trust. Our dualstream approach ensured seamless stakeholder communication and the delivery of a premium, health-focused brand story.",
    },
  ];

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

        {/* Services Grid (Images) */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20"
        >
          {displayImages.map((item, index) => (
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
                    index === displayImages.length - 1
                      ? "object-contain bg-white p-4"
                      : "object-cover"
                  }`}
                />
              </div>

              {/* subtle dark overlay */}
              <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Glassmorphism detail card (theme-matched) */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-cinema-card/60 border border-cinema-gold/30 backdrop-blur-lg rounded-lg p-4 max-w-xs text-center pointer-events-auto">
                  <h4 className="text-cinema-gold font-medium text-lg mb-2">
                    {item.title}
                  </h4>
                  <p className="text-cinema-cream text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Results Section */}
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

        {/* Testimonials */}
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
              {/* Large quotemark */}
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
                  key={testimonial._id}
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
