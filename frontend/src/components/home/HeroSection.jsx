import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

const heroImages = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=90',
  'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1920&q=90',
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920&q=90',
]

export default function HeroSection() {
  const [current, setCurrent] = useState(0)
  const intervalRef = useRef(null)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent(prev => (prev + 1) % heroImages.length)
    }, 6000)
    return () => clearInterval(intervalRef.current)
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background images */}
      {heroImages.map((img, i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: i === current ? 1 : 0 }}
          transition={{ duration: 1.8, ease: [0.77, 0, 0.175, 1] }}
        >
          <img src={img} alt="" className="w-full h-full object-cover" />
        </motion.div>
      ))}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-900/60 via-stone-900/30 to-stone-900/70" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center container-luxe">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <p className="label-sm text-gold mb-8">Mumbai · Delhi · Bengaluru</p>
        </motion.div>

        <div className="overflow-hidden">
          <motion.h1
            className="font-display text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-light text-cream-50 leading-none"
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.77, 0, 0.175, 1], delay: 0.4 }}
          >
            Designing Spaces
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            className="font-display text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-light text-cream-50 leading-none italic"
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.77, 0, 0.175, 1], delay: 0.55 }}
          >
            That Feel Like <span className="text-gold">Home.</span>
          </motion.h1>
        </div>

        <motion.div
          className="mt-8 flex items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <div className="divider-gold" />
          <p className="font-accent italic text-cream-50/70 text-lg">— Priya Mehta, Design Principal</p>
        </motion.div>

        <motion.div
          className="mt-14 flex flex-col sm:flex-row items-start sm:items-center gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          <Link to="/projects" className="btn-primary border-cream-50 text-cream-50 group">
            <span>View Projects</span>
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
          <Link to="/contact" className="font-body text-xs tracking-widest uppercase text-cream-50/70 hover:text-gold transition-colors flex items-center gap-2">
            Start a Project
            <span className="w-8 h-px bg-cream-50/40" />
          </Link>
        </motion.div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-10 right-12 z-10 flex gap-2">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-500 ${i === current ? 'w-8 h-px bg-gold' : 'w-4 h-px bg-cream-50/40'}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="font-body text-xs tracking-widest text-cream-50/50 uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ArrowDown size={14} className="text-gold" />
        </motion.div>
      </motion.div>
    </section>
  )
}
