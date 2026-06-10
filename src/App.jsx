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
import { sanityClient, QUERIES, urlFor } from "./lib/sanity";
import { dummyData } from "./lib/dummyData";

const buildImageUrl = (source) => (source ? urlFor(source).url() : null);

const mapHero = (hero) =>
  hero
    ? { ...hero, backgroundImage: buildImageUrl(hero.backgroundImage) }
    : null;

const mapAbout = (about) =>
  about ? { ...about, founderImage: buildImageUrl(about.founderImage) } : null;

const mapProduction = (item) =>
  item ? { ...item, thumbnail: buildImageUrl(item.thumbnail) } : item;

const mapMarketingResults = (items) =>
  Array.isArray(items) ? items.flatMap((item) => item?.results || []) : [];

function Home({ content }) {
  const { hero, about, services, productions, testimonials, marketingResults } =
    content;

  return (
    <main>
      <Hero data={hero} />
      <About data={about} />
      <OtherServices />
      <Marketing
        services={services}
        results={marketingResults}
        testimonials={testimonials}
      />
      <Production productions={productions} />
      <Team />
      <FAQ />
      <Contact />
    </main>
  );
}

export default function App() {
  const [content, setContent] = useState(dummyData);

  useEffect(() => {
    async function loadSanity() {
      const [
        heroRes,
        aboutRes,
        servicesRes,
        testimonialsRes,
        productionsRes,
        marketingRes,
      ] = await Promise.allSettled([
        sanityClient.fetch(QUERIES.hero),
        sanityClient.fetch(QUERIES.about),
        sanityClient.fetch(QUERIES.services),
        sanityClient.fetch(QUERIES.testimonials),
        sanityClient.fetch(QUERIES.productions),
        sanityClient.fetch(QUERIES.marketingShowcases),
      ]);

      const hero =
        heroRes.status === "fulfilled" && heroRes.value
          ? mapHero(heroRes.value)
          : null;
      const about =
        aboutRes.status === "fulfilled" && aboutRes.value
          ? mapAbout(aboutRes.value)
          : null;
      const services =
        servicesRes.status === "fulfilled" &&
        Array.isArray(servicesRes.value) &&
        servicesRes.value.length
          ? servicesRes.value
          : null;
      const testimonials =
        testimonialsRes.status === "fulfilled" &&
        Array.isArray(testimonialsRes.value) &&
        testimonialsRes.value.length
          ? testimonialsRes.value
          : null;
      const productions =
        productionsRes.status === "fulfilled" &&
        Array.isArray(productionsRes.value) &&
        productionsRes.value.length
          ? productionsRes.value.map(mapProduction)
          : null;
      const marketingResults = (() => {
        if (
          marketingRes.status !== "fulfilled" ||
          !Array.isArray(marketingRes.value) ||
          marketingRes.value.length === 0
        ) {
          return null;
        }

        const results = mapMarketingResults(marketingRes.value);
        return results.length > 0 ? results : null;
      })();

      setContent({
        hero: hero ?? dummyData.hero,
        about: about ?? dummyData.about,
        services: services ?? dummyData.services,
        testimonials: testimonials ?? dummyData.testimonials,
        productions: productions ?? dummyData.productions,
        marketingResults: marketingResults ?? dummyData.marketingResults,
      });
    }

    loadSanity().catch((error) => {
      console.warn("Sanity fetch failed:", error);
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
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/printora" element={<PrintoraPage />} />
        <Route path="/clothing" element={<ClothingPage />} />
        <Route path="/digital-marketing" element={<DigitalMarketing />} />
      </Routes>

      <Footer />
    </div>
  );
}
