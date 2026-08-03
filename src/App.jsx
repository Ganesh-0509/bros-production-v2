import { Helmet } from "react-helmet-async";
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Marketing from "./components/sections/Marketing";
import Production from "./components/sections/Production";
import Team from "./components/sections/Team";
import FAQ from "./components/sections/FAQ";
import Contact from "./components/sections/Contact";
import OtherServices from "./components/sections/OtherServices";
import ServicePage from "./pages/ServicePage";
import ClothingPage from "./pages/ClothingPage";
import PrintoraPage from "./pages/PrintoraPage";
import DigitalMarketing from "./pages/DigitalMarketing";
import CareersPage from "./pages/CareersPage";
import { sanityClient, QUERIES, urlFor } from "./lib/sanity";
import { dummyData } from "./lib/dummyData";
import heroVideoBg from "./assets/videos/bros_prod_landing_animation.mp4";


// ─── Image URL helpers ───────────────────────────────────────────
const buildImageUrl = (source) => (source ? urlFor(source).url() : null);

const mapHero = (hero) =>
  hero
    ? {
      line1: hero.line1 || null,
      line2: hero.line2 || null,
      tagline: hero.tagline || null,
    }
    : null;

const mapAbout = (about) =>
  about
    ? {
      ...about,
      founderImage: about.founderImage
        ? buildImageUrl(about.founderImage)
        : null,
    }
    : null;

const mapProduction = (item) =>
  item
    ? {
      ...item,
      // Sanity stores it as `videoUrl`; component uses `link`
      link: item.videoUrl || item.link || null,
      thumbnail: item.thumbnail ? buildImageUrl(item.thumbnail) : null,
    }
    : item;

const mapTeamMember = (member) =>
  member
    ? {
      ...member,
      photo: member.photo ? buildImageUrl(member.photo) : null,
    }
    : member;

const mapOtherService = (svc) =>
  svc
    ? {
      ...svc,
      logo: svc.logo ? buildImageUrl(svc.logo) : null,
    }
    : svc;

const mapMarketingShowcase = (item) =>
  item
    ? {
      ...item,
      image: item.image ? buildImageUrl(item.image) : null,
      // `src` alias so Marketing.jsx displayImages can use either key
      src: item.image ? buildImageUrl(item.image) : null,
    }
    : item;

// Flatten result stats from all marketing showcases
const flattenMarketingResults = (showcases) => {
  if (!Array.isArray(showcases)) return [];
  const results = showcases.flatMap((s) => s?.results || []);
  return results.length > 0 ? results : null;
};

// ─── Home page ───────────────────────────────────────────────────
function Home({ content }) {
  const {
    hero,
    about,
    faqs,
    team,
    otherServices,
    productions,
    marketingShowcases,
    marketingResults,
    testimonials,
  } = content;

  return (
    <main className="relative">
      {/* Full Landing Page Fixed Ambient Looping Video Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover filter saturate-150 contrast-125"
        >
          <source src={heroVideoBg} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-studio-canvas/70 via-transparent to-studio-canvas/90" />
      </div>

      <div className="relative z-10">
        <Hero data={hero} />
        <About data={about} />
        <OtherServices otherServices={otherServices} />
        <Marketing
          marketingShowcases={marketingShowcases}
          results={marketingResults}
          testimonials={testimonials}
        />
        <Production productions={productions} />
        <Team team={team} />
        <FAQ faqs={faqs} />
        <Contact />
      </div>
    </main>
  );
}

// ─── App ─────────────────────────────────────────────────────────
export default function App() {
  const [content, setContent] = useState(dummyData);

  useEffect(() => {
    async function loadSanity() {
      const [
        heroRes,
        aboutRes,
        faqsRes,
        teamRes,
        otherServicesRes,
        productionsRes,
        marketingRes,
        testimonialsRes,
      ] = await Promise.allSettled([
        sanityClient.fetch(QUERIES.hero),
        sanityClient.fetch(QUERIES.about),
        sanityClient.fetch(QUERIES.faqs),
        sanityClient.fetch(QUERIES.team),
        sanityClient.fetch(QUERIES.otherServices),
        sanityClient.fetch(QUERIES.homeProductions),
        sanityClient.fetch(QUERIES.homeMarketingShowcases),
        sanityClient.fetch(QUERIES.testimonials),
      ]);

      // ── Hero ──────────────────────────────────────────────────
      const hero =
        heroRes.status === "fulfilled" && heroRes.value
          ? mapHero(heroRes.value)
          : null;

      // ── About ─────────────────────────────────────────────────
      const about =
        aboutRes.status === "fulfilled" && aboutRes.value
          ? mapAbout(aboutRes.value)
          : null;

      // ── FAQs ──────────────────────────────────────────────────
      const faqs =
        faqsRes.status === "fulfilled" &&
          Array.isArray(faqsRes.value) &&
          faqsRes.value.length
          ? faqsRes.value
          : null;

      // ── Team ──────────────────────────────────────────────────
      const team =
        teamRes.status === "fulfilled" &&
          Array.isArray(teamRes.value) &&
          teamRes.value.length
          ? teamRes.value.map(mapTeamMember)
          : null;

      // ── Other Services ────────────────────────────────────────
      const otherServices =
        otherServicesRes.status === "fulfilled" &&
          Array.isArray(otherServicesRes.value) &&
          otherServicesRes.value.length
          ? otherServicesRes.value.map(mapOtherService)
          : null;

      // ── Productions ───────────────────────────────────────────
      const productions =
        productionsRes.status === "fulfilled" &&
          Array.isArray(productionsRes.value) &&
          productionsRes.value.length
          ? productionsRes.value.map(mapProduction)
          : null;

      // ── Marketing Showcases ───────────────────────────────────
      const marketingShowcases =
        marketingRes.status === "fulfilled" &&
          Array.isArray(marketingRes.value) &&
          marketingRes.value.length
          ? marketingRes.value.map(mapMarketingShowcase)
          : null;

      // ── Marketing Result Stats (flattened from showcases) ─────
      const marketingResults = marketingShowcases
        ? flattenMarketingResults(marketingShowcases)
        : null;

      // ── Testimonials ──────────────────────────────────────────
      const testimonials =
        testimonialsRes.status === "fulfilled" &&
          Array.isArray(testimonialsRes.value) &&
          testimonialsRes.value.length
          ? testimonialsRes.value
          : null;

      setContent({
        hero: hero ?? dummyData.hero,
        about: about ?? dummyData.about,
        faqs: faqs ?? dummyData.faqs,
        team: team ?? dummyData.team,
        otherServices: otherServices ?? dummyData.otherServices,
        productions: productions ?? dummyData.productions,
        marketingShowcases: marketingShowcases ?? dummyData.marketingShowcases,
        marketingResults: marketingResults ?? dummyData.marketingResults,
        testimonials: testimonials ?? dummyData.testimonials,
      });
    }

    loadSanity().catch((error) => {
      console.warn("[Sanity] fetch failed — using fallback data:", error);
    });
  }, []);

  return (
    <div className="relative grain">
      <Helmet>
        <title>
          Bros Companies | Production, Digital Marketing, Clothing & Print
          Solutions
        </title>

        <meta
          name="description"
          content="Bros Companies is a creative collective offering film production, digital marketing, clothing, and print solutions. Everything your brand needs to be seen, remembered, and celebrated."
        />

        <meta
          property="og:title"
          content="Bros Companies | One Vision. Multiple Creations."
        />

        <meta
          property="og:description"
          content="Production. Marketing. Clothing. Print. A creative collective helping brands create, grow, and stand out."
        />

        <meta property="og:type" content="website" />

        <link rel="canonical" href="https://broscompanies.com" />
      </Helmet>

      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home content={content} />} />
        <Route path="/about" element={<Home content={content} />} />
        <Route path="/services" element={<Home content={content} />} />
        <Route path="/marketing" element={<Home content={content} />} />
        <Route path="/contact" element={<Home content={content} />} />

        <Route path="/production" element={<ServicePage customSlug="bros-production" />} />
        <Route path="/printora" element={<PrintoraPage />} />
        <Route path="/clothing" element={<ClothingPage />} />
        <Route path="/digital-marketing" element={<DigitalMarketing />} />
        <Route path="/careers" element={<CareersPage />} />

        {/* Universal Catch-all Route — prevents ANY blank page or 404 error */}
        <Route path="*" element={<Home content={content} />} />
      </Routes>

      <Footer />
    </div>
  );
}
