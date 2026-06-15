import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

export const sanityClient = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || "wmwldhze",
  dataset: import.meta.env.VITE_SANITY_DATASET || "production",
  useCdn: import.meta.env.DEV ? false : true,
  apiVersion: "2024-01-01",
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source) {
  return builder.image(source);
}

// ─── GROQ Queries ────────────────────────────────────────────────

export const QUERIES = {
  // Hero section — singleton doc with fixed ID "siteHomeHero"
  hero: `coalesce(
    *[_type == "hero" && _id == "drafts.siteHomeHero"][0]{
      line1,
      line2,
      tagline
    },
    *[_type == "hero" && _id == "siteHomeHero"][0]{
      line1,
      line2,
      tagline
    },
    *[_type == "hero" && _id == "drafts.siteHero"][0]{
      line1,
      line2,
      tagline
    },
    *[_type == "hero" && _id == "siteHero"][0]{
      line1,
      line2,
      tagline
    }
  )`,

  // About section — singleton doc with fixed ID "siteHomeAbout"
  about: `coalesce(
    *[_type == "about" && _id == "drafts.siteHomeAbout"][0]{
      founderImage,
      stats[]{ value, label },
      subtitle,
      founderBio
    },
    *[_type == "about" && _id == "siteHomeAbout"][0]{
      founderImage,
      stats[]{ value, label },
      subtitle,
      founderBio
    },
    *[_type == "about" && _id == "drafts.siteAbout"][0]{
      founderImage,
      stats[]{ value, label },
      subtitle,
      founderBio
    },
    *[_type == "about" && _id == "siteAbout"][0]{
      founderImage,
      stats[]{ value, label },
      subtitle,
      founderBio
    }
  )`,

  // FAQ — all items ordered by display order
  faqs: `*[_type == "faq"] | order(order asc){
    _id,
    question,
    answer,
    order
  }`,

  // Team members — ordered by display order
  team: `*[_type == "team"] | order(order asc){
    _id,
    name,
    role,
    photo,
    instagramUrl,
    order
  }`,

  // Other Services — logos for the 4 service cards
  otherServices: `*[_type == "otherService"]{
    _id,
    serviceKey,
    logo
  }`,

  // Production works — newest first
  productions: `*[_type == "production"] | order(publishedAt desc){
    _id,
    title,
    category,
    description,
    thumbnail,
    videoUrl,
    tags
  }`,

  // Marketing showcases — work images, insta url, and hover descriptions
  marketingShowcases: `*[_type == "marketingShowcase"] | order(order asc){
    _id,
    title,
    description,
    results[],
    image,
    instagramUrl,
    order
  }`,

  // Marketing collaboration images — singleton
  marketingCollaborations: `*[_type == "marketingCollaboration" && _id in ["siteMarketingCollaboration", "drafts.siteMarketingCollaboration"]][0]{
    images[]{ ..., asset-> }
  }`,

  // Client reviews / testimonials
  testimonials: `*[_type == "testimonial"] | order(order asc){
    _id,
    name,
    role,
    company,
    quote,
    rating,
    order
  }`,

  // ── Clothing page — singleton ──────────────────────────────────
  clothing: `*[_type == "clothing" && _id in ["siteClothing", "drafts.siteClothing"]][0]{
    jerseys[]{ ..., asset-> },
    shirts[]{ ..., asset-> },
    jeans[]{ ..., asset-> },
    shoes[]{ ..., asset-> },
    watches[]{ ..., asset-> }
  }`,

  // ── Printora page — singleton ──────────────────────────────────
  printora: `*[_type == "printora" && _id in ["sitePrintora", "drafts.sitePrintora"]][0]{
    featuredImages[]{ ..., asset-> }
  }`,

  // ── Production posters — singleton ────────────────────────────
  productionPosters: `*[_type == "productionPosters" && _id in ["siteProductionPosters", "drafts.siteProductionPosters"]][0]{
    posters[]{ ..., asset-> }
  }`,
};
