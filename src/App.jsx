import { Helmet } from 'react-helmet-async'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Marketing from './components/sections/Marketing'
import Production from './components/sections/Production'
import Contact from './components/sections/Contact'

// ─── For Production: replace with Sanity CMS fetch ──────────────
// import { sanityClient, QUERIES } from './lib/sanity'
// import { useState, useEffect } from 'react'
// Then do: const [data, setData] = useState(null)
// useEffect(() => { sanityClient.fetch(QUERIES.hero).then(setData) }, [])

import { dummyData } from './lib/dummyData'

export default function App() {
  // Using dummy data during development
  // In production, replace with actual Sanity CMS data fetched via useSanity hooks
  const {
    hero,
    about,
    services,
    productions,
    testimonials,
    marketingResults,
  } = dummyData

  // Optional: set this to your video file path, e.g. '/assets/showreel.mp4'
  // Place the video in /public/assets/ folder
  const videoSrc = null // '/assets/showreel.mp4'

  return (
    <div className="relative grain">
      <Helmet>
        <title>Bros Productions | Cinematic Brand Storytelling</title>
        <meta name="description" content="Bros Productions — A premium production and digital marketing agency in Chennai. Short films, ad films, brand identity, social media marketing." />
        <meta property="og:title" content="Bros Productions | Cinematic Brand Storytelling" />
        <meta property="og:description" content="Where stories become cinema. Premium production & digital marketing." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://brosproductions.in" />
      </Helmet>

      <Navbar />

      <main>
        <Hero data={hero} />
        <About data={about} />
        <Marketing
          services={services}
          results={marketingResults}
          testimonials={testimonials}
        />
        <Production
          productions={productions}
          videoSrc={videoSrc}
        />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
