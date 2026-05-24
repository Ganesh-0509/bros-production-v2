// ─── hero.js ─────────────────────────────────────────────────────
export const hero = {
  name: 'hero',
  title: 'Hero Section',
  type: 'document',
  fields: [
    { name: 'headline', title: 'Headline', type: 'string', description: 'Use \\n for line break. E.g. "Where Stories\\nBecome Cinema"' },
    { name: 'tagline', title: 'Tagline', type: 'text', rows: 2 },
    { name: 'ctaText', title: 'CTA Button Text', type: 'string' },
    { name: 'ctaLink', title: 'CTA Link', type: 'string' },
    { name: 'backgroundImage', title: 'Background Image', type: 'image', options: { hotspot: true } },
  ],
}

// ─── about.js ────────────────────────────────────────────────────
export const about = {
  name: 'about',
  title: 'About Section',
  type: 'document',
  fields: [
    { name: 'title', title: 'Section Title', type: 'string' },
    { name: 'subtitle', title: 'Subtitle', type: 'string' },
    { name: 'description', title: 'Description', type: 'text', rows: 4 },
    { name: 'founderName', title: 'Founder Name', type: 'string' },
    { name: 'founderRole', title: 'Founder Role', type: 'string' },
    { name: 'founderBio', title: 'Founder Bio', type: 'text', rows: 3 },
    { name: 'founderImage', title: 'Founder Photo', type: 'image', options: { hotspot: true } },
    {
      name: 'stats',
      title: 'Stats',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'value', title: 'Value (e.g. 50+)', type: 'string' },
          { name: 'label', title: 'Label', type: 'string' },
        ],
      }],
    },
  ],
}

// ─── production.js ───────────────────────────────────────────────
export const production = {
  name: 'production',
  title: 'Production Work',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Short Film', value: 'Short Film' },
          { title: 'Ad Film', value: 'Ad Film' },
          { title: 'YouTube', value: 'YouTube' },
          { title: 'Poster', value: 'Poster' },
        ],
      },
    },
    { name: 'description', title: 'Description', type: 'text', rows: 3 },
    { name: 'thumbnail', title: 'Thumbnail Image', type: 'image', options: { hotspot: true } },
    { name: 'videoUrl', title: 'Video URL (YouTube/Vimeo)', type: 'url' },
    {
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [{ type: 'string' }],
    },
    { name: 'publishedAt', title: 'Published At', type: 'datetime' },
  ],
  preview: {
    select: { title: 'title', subtitle: 'category', media: 'thumbnail' },
  },
}

// ─── service.js ──────────────────────────────────────────────────
export const service = {
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    { name: 'title', title: 'Service Title', type: 'string' },
    { name: 'icon', title: 'Icon Symbol (e.g. ◈)', type: 'string' },
    { name: 'description', title: 'Description', type: 'text', rows: 3 },
    { name: 'order', title: 'Display Order', type: 'number' },
  ],
}

// ─── testimonial.js ──────────────────────────────────────────────
export const testimonial = {
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    { name: 'name', title: 'Client Name', type: 'string' },
    { name: 'role', title: 'Role', type: 'string' },
    { name: 'company', title: 'Company', type: 'string' },
    { name: 'quote', title: 'Testimonial Quote', type: 'text', rows: 3 },
    { name: 'rating', title: 'Rating (1-5)', type: 'number', validation: Rule => Rule.min(1).max(5) },
    { name: 'avatar', title: 'Avatar Photo', type: 'image', options: { hotspot: true } },
    { name: 'order', title: 'Display Order', type: 'number' },
  ],
}

// ─── marketingShowcase.js ─────────────────────────────────────────
export const marketingShowcase = {
  name: 'marketingShowcase',
  title: 'Marketing Showcase',
  type: 'document',
  fields: [
    { name: 'title', title: 'Campaign Title', type: 'string' },
    { name: 'description', title: 'Description', type: 'text', rows: 3 },
    {
      name: 'results',
      title: 'Results',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'metric', title: 'Metric (e.g. 3×)', type: 'string' },
          { name: 'label', title: 'Label', type: 'string' },
        ],
      }],
    },
    { name: 'image', title: 'Campaign Image', type: 'image', options: { hotspot: true } },
    { name: 'order', title: 'Display Order', type: 'number' },
  ],
}

export default { hero, about, production, service, testimonial, marketingShowcase }
