import React from 'react'
import { motion } from 'framer-motion'

const MARQUEE_ITEMS = [
  'BROS PRODUCTION',
  'BROS DIGITAL MARKETING',
  'BROS CLOTHING',
  'BROS PRINTORA',
  'CINEMATIC AD SHOOTS',
  'BRANDING',
  'CUSTOM STREETWEAR',
  'HD PRINTING',
]

export default function MarqueeTicker() {
  // Duplicate array 4 times for continuous loop without breaks
  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <div className="relative w-full overflow-hidden bg-studio-canvas border-y border-white/10 py-5 my-12 z-20">
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-studio-canvas to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-studio-canvas to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex whitespace-nowrap gap-8 items-center"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: 25,
        }}
      >
        {repeatedItems.map((item, idx) => (
          <div key={idx} className="flex items-center gap-8 flex-shrink-0">
            <span className="font-mono text-sm md:text-base tracking-[0.25em] font-semibold text-white uppercase hover:text-amber-400 transition-colors cursor-default">
              {item}
            </span>
            <span className="w-2 h-2 rounded-full bg-amber-500/80 shadow-[0_0_10px_#f59e0b]" />
          </div>
        ))}
      </motion.div>
    </div>
  )
}
