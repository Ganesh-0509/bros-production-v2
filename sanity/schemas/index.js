// Sanity CMS Schema Definitions for Bros Productions
// Place these files inside your Sanity Studio project under /schemas/

// Run: npm create sanity@latest -- --template clean --create-project "Bros Productions" --dataset production
// Then copy these schema files into your studio's schemas/ folder

import hero from './hero'
import about from './about'
import production from './production'
import service from './service'
import testimonial from './testimonial'
import marketingShowcase from './marketingShowcase'

export const schemaTypes = [
  hero,
  about,
  production,
  service,
  testimonial,
  marketingShowcase,
]
