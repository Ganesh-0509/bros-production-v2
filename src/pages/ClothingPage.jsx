import React, { useEffect, useState } from "react";
import { sanityClient, QUERIES, urlFor } from "../lib/sanity";
import Contact from "../components/sections/Contact";

import jersey1 from "../assets/images/jersey_collection_1.jpg";
import jersey2 from "../assets/images/jersey_collection_2.jpg";
import jersey3 from "../assets/images/jersey_collection_3.jpg";
import shirt1 from "../assets/images/shirts_collection_1.jpg";
import shirt2 from "../assets/images/shirts_collection_2.jpg";
import shirt3 from "../assets/images/shirts_collection_3.jpg";
import shoe1 from "../assets/images/nike_shoe_1.jpg";
import shoe2 from "../assets/images/nike_shoe_3.jpg";
import shoe3 from "../assets/images/nike_shoe_4.jpg";
import watch1 from "../assets/images/watch_collection_1.jpg";
import watch2 from "../assets/images/watch_collection_2.jpg";
import watch3 from "../assets/images/watch_collection_3.jpg";
import jeans1 from "../assets/images/jeans_collection_1.jpg";
import jeans2 from "../assets/images/jeans_collection_2.jpg";
import jeans3 from "../assets/images/jeans_collection_3.jpg";

import localBgVideo from "../assets/videos/bros_clothing_land_anim.mp4";

const DEFAULT_PALETTE_STYLE = {
  background: "linear-gradient(180deg,#111827,#0f172a)",
};

function ImageGrid({ title, images }) {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");

    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="mb-20">
      <div className="flex items-center gap-3 mb-6">
        <div className="gold-line" />
        <span className="section-label">{title}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {images.map((src, idx) => (
          <div
            key={idx}
            onClick={scrollToContact}
            className="group relative overflow-hidden border border-cinema-border hover:border-cinema-gold/40 transition-all duration-500 cursor-pointer bg-cinema-card hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(212,175,55,0.15)]"
          >
            {/* Image */}
            <div className="h-72 overflow-hidden">
              <img
                src={src}
                alt={`${title} ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />

            {/* Category Badge */}
            <div className="absolute top-4 left-4">
              <span className="font-mono text-[10px] tracking-cinematic uppercase border border-cinema-gold/30 bg-black/40 backdrop-blur-sm px-2 py-1 text-cinema-gold">
                {title}
              </span>
            </div>

            {/* Bottom Content */}
            <div className="absolute bottom-4 left-4 right-4">
              <h4 className="text-lg text-cinema-cream font-light mb-1 group-hover:text-cinema-gold transition-colors duration-300">
                {title} #{idx + 1}
              </h4>

              <p className="text-sm text-cinema-muted">Premium Collection</p>
            </div>

            {/* Hover Arrow */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
              <div className="w-12 h-12 rounded-full border border-cinema-gold bg-black/40 backdrop-blur-sm flex items-center justify-center text-cinema-gold text-xl">
                →
              </div>
            </div>

            {/* Gold Reveal Line */}
            <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-cinema-gold group-hover:w-full transition-all duration-500" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function ClothingPage() {
  const [clothing, setClothing] = useState(null);
  const [bgVideoUrl, setBgVideoUrl] = useState(null);

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        const res = await sanityClient.fetch(QUERIES.clothing);
        if (!mounted) return;
        setClothing(res || null);

        // Resolve background video if provided as a string or object
        const videoField = res?.backgroundVideo;
        let resolvedVideo = null;
        if (typeof videoField === "string" && videoField.length) {
          resolvedVideo = videoField;
        } else if (videoField && videoField.asset && videoField.asset.url) {
          resolvedVideo = videoField.asset.url;
        }

        setBgVideoUrl(resolvedVideo);
      } catch (err) {
        console.warn("Clothing fetch failed:", err);
      }
    }

    load();
    return () => (mounted = false);
  }, []);

  // Determine images per category: prefer Sanity-provided images, then local fallbacks
  const jerseys = (Array.isArray(clothing?.categories)
    ? clothing.categories.find((c) => /jersey/i.test(c.title))?.images || null
    : null) || [jersey1, jersey2, jersey3];

  const shirts = (Array.isArray(clothing?.categories)
    ? clothing.categories.find((c) => /shirt/i.test(c.title))?.images || null
    : null) || [shirt1, shirt2, shirt3];

  const shoes = (Array.isArray(clothing?.categories)
    ? clothing.categories.find((c) => /shoe|sneaker|boot/i.test(c.title))
        ?.images || null
    : null) || [shoe1, shoe2, shoe3];

  const watches = (Array.isArray(clothing?.categories)
    ? clothing.categories.find((c) => /watch/i.test(c.title))?.images || null
    : null) || [watch1, watch2, watch3];

  const jeans = (Array.isArray(clothing?.categories)
    ? clothing.categories.find((c) => /jean|denim/i.test(c.title))?.images ||
      null
    : null) || [jeans1, jeans2, jeans3];

  // If sanity returns image objects, map them to URLs
  const resolveIfAsset = (arr) => {
    if (!Array.isArray(arr)) return arr;
    return arr
      .map((it) => {
        if (typeof it === "string") return it;
        if (it && it.asset && it.asset._ref) {
          // Best-effort: if Sanity image object, use urlFor
          try {
            return urlFor(it).url();
          } catch (e) {
            return null;
          }
        }
        return it?.url || null;
      })
      .filter(Boolean);
  };

  const jerseysResolved = resolveIfAsset(jerseys);
  const shirtsResolved = resolveIfAsset(shirts);
  const jeansResolved = resolveIfAsset(jeans);
  const shoesResolved = resolveIfAsset(shoes);
  const watchesResolved = resolveIfAsset(watches);

  const finalBgVideo = bgVideoUrl || localBgVideo || null;

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[clamp(500px,75vh,800px)] flex items-center justify-center overflow-hidden">
        <div className="noise-overlay" />

        {finalBgVideo ? (
          <video
            src={finalBgVideo}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
        ) : (
          <div className="absolute inset-0" style={DEFAULT_PALETTE_STYLE} />
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-cinema-black/50 via-cinema-black/70 to-cinema-black" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="gold-line" />
            <span className="section-label">Bros Clothings</span>
            <div className="gold-line" />
          </div>

          <h1 className="section-title mb-4">Bros Clothings</h1>

          <p className="text-cinema-muted max-w-2xl mx-auto">
            Premium jerseys, shirts, shoes and watches curated for style and
            comfort.
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="relative bg-cinema-black py-24 lg:py-36 overflow-hidden">
        <div className="noise-overlay" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-5">
              <div className="gold-line" />
              <span className="section-label">Collection</span>
            </div>

            <h2 className="section-title">
              Featured{" "}
              <em className="text-gradient-gold not-italic">Products</em>
            </h2>
          </div>

          <ImageGrid title="Jerseys" images={jerseysResolved} />
          <ImageGrid title="Shirts" images={shirtsResolved} />
          <ImageGrid title="Jeans" images={jeansResolved} />
          <ImageGrid title="Shoes" images={shoesResolved} />
          <ImageGrid title="Watches" images={watchesResolved} />
        </div>
      </section>
      <Contact/>
    </>
  );
}
