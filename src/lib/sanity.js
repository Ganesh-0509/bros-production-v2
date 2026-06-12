import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

export const sanityClient = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || "8isusfkd",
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
  // Hero section — singleton doc with fixed ID "siteHero"
  hero: `*[_type == "hero" && _id in ["siteHero", "drafts.siteHero"]][0]{
    line1,
    line2,
    tagline
  }`,

  // About section — singleton doc with fixed ID "siteAbout"
  about: `*[_type == "about" && _id in ["siteAbout", "drafts.siteAbout"]][0]{
    founderImage,
    stats[]{ value, label },
    subtitle,
    founderBio
  }`,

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

  // Marketing showcases — work images and hover descriptions
  marketingShowcases: `*[_type == "marketingShowcase"] | order(order asc){
    _id,
    title,
    description,
    results[],
    image,
    order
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
};
