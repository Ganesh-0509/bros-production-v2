// ─── Dummy data for development ──────────────────────────────────
// Replace with Sanity CMS data in production

import shortFilm1 from "../assets/images/shortFilm1.jpg";
import shortFilm2 from "../assets/images/shortFilm2.jpg";
import shortFilm3 from "../assets/images/shortFilm3.jpg";

export const dummyData = {
  hero: {
    headline: "Stories That Stay\nBrand That Speaks",
    tagline:
      "A premium production & digital marketing agency crafting powerful brand experiences through film, design, and strategy.",
    ctaText: "View Our Work",
    ctaLink: "#production",
  },

  about: {
    title: "We Are Bros Productions",
    subtitle: "Storytellers. Strategists. Creators.",
    description:
      "A dynamic marketing and branding company dedicated to transforming ideas into impactful brand experiences. We specialize in building strong brand identities, creative marketing campaigns, and powerful digital strategies that connect businesses with their audience in meaningful ways.",
    founderName: "Lakshith Anand",
    founderRole: "Founder & CEO",
    founderBio:
      "With a vision to bridge creativity and commerce, Lakshith built Bros Productions to be a one-stop destination for brands seeking authentic storytelling and measurable results.",
    stats: [
      { value: "50+", label: "Projects Delivered" },
      { value: "30+", label: "Happy Clients" },
      { value: "5+", label: "Short Films" },
      { value: "3", label: "Years of Excellence" },
    ],
  },

  services: [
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
        "Print and digital design that captures attention and communicates your message with impact.",
    },
  ],

  productions: [
    {
      _id: "p1",
      title: "Anbil Mudikiren | Short film | Chennai tales | Bros Production",
      category: "Short Film",
      description:
        "A Chennai Tales film exploring the fragility of love. Directed by Sujith Babu.",
      // tags: ["Short Film", "Drama", "Tamil"],
      thumbnail: shortFilm1,
      link: "https://youtu.be/EkX4EDGtqc0?si=sfVXmGLujvAJqNHH",
    },
    {
      _id: "p2",
      title:
        "Lilly - A tale by Arun | A Lakshith Anand Film | Esemor Productions | Chennai Tales",
      category: "Short Film",
      description:
        " A touching short film about love, loss, and remembrance. Lilly explores how memories keep our loved ones alive long after they are gone.",
      // tags: ["Commercial"],
      thumbnail: shortFilm2,
      link: "https://youtu.be/FGtf4mCjJt8?si=UITF5chi16CtMXk_",
    },
    {
      _id: "p3",
      title:
        "Vidai Peravaa | Short Film | Akash | Krisha | Aarit Bala | Lakshith | Esemor Productions",
      category: "Short Film",
      description:
        "A heartwarming short film that captures the essence of love, companionship, and the beauty of everyday moments shared between Ram and Janani.",
      // tags: ["YouTube", "Campaign"],
      thumbnail: shortFilm3,
      link: "https://youtu.be/H8B30f-jH4Y?si=4yiQujVeoUfmZDIc",
    },
  ],

  testimonials: [
    {
      _id: "t1",
      name: "Dhatchayani Sudha",
      role: "Founder",
      company: "Shudha's Beauty Buzz",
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
  ],

  marketingResults: [
    { metric: "3×", label: "Average Engagement Increase" },
    { metric: "85%", label: "Client Retention Rate" },
    { metric: "200%", label: "Avg. ROI on Ad Campaigns" },
    { metric: "50+", label: "Brands Transformed" },
  ],
};
