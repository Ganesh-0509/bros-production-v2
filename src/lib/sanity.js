import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

// Replace these with your actual Sanity project values
// from https://sanity.io/manage
export const sanityClient = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || "your-project-id",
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
  hero: `*[_type == "hero"][0]{
    headline,
    tagline,
    ctaText,
    ctaLink,
    backgroundVideo,
    backgroundImage
  }`,

  about: `*[_type == "about"][0]{
    title,
    subtitle,
    description,
    founderName,
    founderRole,
    founderBio,
    founderImage,
    stats[]{ value, label }
  }`,

  productions: `*[_type == "production"] | order(publishedAt desc){
    _id,
    title,
    category,
    description,
    thumbnail,
    videoUrl,
   backgroundVideo,
   tags
  }`,

  services: `*[_type == "service"] | order(order asc){
    _id,
    title,
    description,
    icon
  }`,

  testimonials: `*[_type == "testimonial"] | order(order asc){
    _id,
    name,
    role,
    company,
    quote,
    avatar,
    rating
  }`,

  marketingShowcases: `*[_type == "marketingShowcase"] | order(order asc){
    _id,
    title,
    description,
    results[],
    image
  }`,

  // Clothing page: optional document that can supply a background video/image and categorized image arrays
  clothing: `*[_type == "clothing"][0]{
    title,
    backgroundVideo,
    backgroundImage,
    categories[]{
      title,
      images[]
    }
  }`,
};
