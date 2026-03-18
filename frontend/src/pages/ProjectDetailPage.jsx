import { useState, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { ArrowLeft, ArrowRight, X, MapPin, Calendar, Maximize2 } from 'lucide-react'
import { projectsApi } from '../utils/api'
import { PageTransition, RevealOnScroll } from '../components/common/ScrollToTop'

const FALLBACK = {
  title: 'Bandra Penthouse', category: 'Residential', location: 'Mumbai, Maharashtra',
  size: '3200 sq ft', year: 2023,
  subtitle: 'A modern sanctuary above the city',
  heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920',
  designStory: 'Perched 28 floors above sea level, this Bandra penthouse required a design language that honored its extraordinary views while creating intimate, livable spaces. We stripped away the superfluous and let the city become the art.',
  philosophy: 'Where the city meets the sky — designing spaces that breathe with their surroundings.',
  materialsUsed: [
    { name: 'Calacatta Marble', description: 'Italian marble for kitchen countertops and flooring' },
    { name: 'Smoked Oak', description: 'Custom millwork throughout the living areas' },
    { name: 'Brushed Brass', description: 'Hardware and fixture accents' },
  ],
  images: [
    { url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200', roomCategory: 'Living Room' },
    { url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200', roomCategory: 'Kitchen' },
    { url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200', roomCategory: 'Bedroom' },
    { url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1200', roomCategory: 'Bathroom' },
  ],
  clientTestimonial: { text: 'Priya understood our vision from day one. The result is a home that feels like us — effortlessly beautiful and deeply personal.', clientName: 'Rohit & Meera Sharma', clientTitle: 'Business Family, Mumbai' },
  budget: '₹1.2 Cr', duration: '8 months',
}

function Lightbox({ images, index, onClose }) {
  const [current, setCurrent] = useState(index)
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-stone-900/97 flex items-center justify-center"
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute top-6 right-6 text-cream-50/60 hover:text-gold z-10">
        <X size={24} />
      </button>
      <button onClick={(e) => { e.stopPropagation(); setCurrent(p => (p - 1 + images.length) % images.length) }}
        className="absolute left-6 text-cream-50/60 hover:text-gold z-10">
        <ArrowLeft size={24} />
      </button>
      <motion.img
        key={current}
        src={images[current]?.url || images[current]}
        alt=""
        className="max-h-[90vh] max-w-[90vw] object-contain"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={e => e.stopPropagation()}
      />
      <button onClick={(e) => { e.stopPropagation(); setCurrent(p => (p + 1) % images.length) }}
        className="absolute right-6 text-cream-50/60 hover:text-gold z-10">
        <ArrowRight size={24} />
      </button>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 font-body text-xs text-cream-50/40 tracking-widest">
        {current + 1} / {images.length}
      </div>
    </motion.div>
  )
}

function BeforeAfterSlider({ before, after, label }) {
  const [pos, setPos] = useState(50)
  const ref = useRef(null)

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left
    setPos(Math.min(100, Math.max(0, (x / rect.width) * 100)))
  }

  return (
    <div className="relative aspect-video overflow-hidden cursor-col-resize select-none" ref={ref}
      onMouseMove={handleMove} onTouchMove={handleMove}>
      <img src={after} alt="After" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img src={before} alt="Before" className="absolute inset-0 w-full h-full object-cover" style={{ width: `${100 / (pos / 100)}%` }} />
      </div>
      <div className="absolute top-0 bottom-0 w-px bg-gold" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gold flex items-center justify-center shadow-lg">
          <div className="flex gap-1">
            <ArrowLeft size={10} className="text-cream-50" />
            <ArrowRight size={10} className="text-cream-50" />
          </div>
        </div>
      </div>
      <div className="absolute top-4 left-4 label-sm text-cream-50 bg-stone-900/60 px-3 py-1">Before</div>
      <div className="absolute top-4 right-4 label-sm text-cream-50 bg-stone-900/60 px-3 py-1">After</div>
      {label && <div className="absolute bottom-4 left-1/2 -translate-x-1/2 label-sm text-cream-50 bg-stone-900/60 px-4 py-1">{label}</div>}
    </div>
  )
}

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const [lightbox, setLightbox] = useState(null)
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  const { data, isLoading } = useQuery({
    queryKey: ['project', slug],
    queryFn: () => projectsApi.getOne(slug),
  })
  const { data: adjData } = useQuery({
    queryKey: ['project-adjacent', slug],
    queryFn: () => projectsApi.getAdjacent(slug),
  })

  const project = data?.data?.data || FALLBACK
  const adjacent = adjData?.data?.data || {}

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center bg-cream-50">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-px bg-gold animate-pulse" />
        <p className="label-sm text-stone-400">Loading</p>
      </div>
    </div>
  )

  const allImages = project.images || []

  return (
    <PageTransition>
      <Helmet><title>{project.title} — Luxe Interiors</title></Helmet>

      {lightbox !== null && (
        <Lightbox images={allImages} index={lightbox} onClose={() => setLightbox(null)} />
      )}

      {/* Cinematic Hero */}
      <div ref={heroRef} className="relative h-screen overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0 scale-110">
          <img src={project.heroImage} alt={project.title} className="w-full h-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900/50 via-transparent to-stone-900/80" />
        <div className="absolute inset-0 flex flex-col justify-end container-luxe pb-20">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }}>
            <p className="label-sm text-gold mb-4">{project.category}</p>
            <h1 className="heading-xl text-cream-50 mb-4">{project.title}</h1>
            {project.subtitle && <p className="font-accent italic text-cream-50/70 text-xl max-w-xl">{project.subtitle}</p>}
          </motion.div>
        </div>
        <Link to="/projects" className="absolute top-28 left-12 flex items-center gap-2 text-cream-50/70 hover:text-gold transition-colors font-body text-xs tracking-widest uppercase">
          <ArrowLeft size={14} /> All Projects
        </Link>
      </div>

      {/* Project meta */}
      <section className="bg-stone-900 py-12">
        <div className="container-luxe">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              ['Location', project.location, MapPin],
              ['Size', project.size, null],
              ['Year', project.year, Calendar],
              ['Duration', project.duration, null],
            ].filter(([, v]) => v).map(([label, value, Icon]) => (
              <div key={label}>
                <p className="label-sm text-gold mb-2">{label}</p>
                <p className="font-display text-lg text-cream-50 flex items-center gap-2">
                  {Icon && <Icon size={14} className="text-gold" />}{value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Design Story */}
      {project.designStory && (
        <section className="section-pad bg-cream-50">
          <div className="container-luxe">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <RevealOnScroll>
                <p className="label-sm mb-4">Design Story</p>
                <h2 className="heading-md text-stone-900 mb-8">The Thinking<br /><em>Behind the Space</em></h2>
                <p className="prose-luxe text-lg leading-loose">{project.designStory}</p>
                {project.philosophy && (
                  <blockquote className="mt-8 pl-6 border-l-2 border-gold font-accent italic text-stone-600 text-lg">
                    "{project.philosophy}"
                  </blockquote>
                )}
              </RevealOnScroll>
              {allImages[0] && (
                <RevealOnScroll delay={0.2}>
                  <div className="img-zoom aspect-[4/5]">
                    <img src={allImages[0].url} alt="" className="w-full h-full object-cover" />
                  </div>
                </RevealOnScroll>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Gallery */}
      {allImages.length > 0 && (
        <section className="section-pad bg-cream-100">
          <div className="container-luxe">
            <RevealOnScroll>
              <p className="label-sm mb-4">Gallery</p>
              <h2 className="heading-md text-stone-900 mb-16">Through Every <em>Room</em></h2>
            </RevealOnScroll>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {allImages.map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.7 }}
                  className={`img-zoom cursor-zoom-in group relative ${i === 0 ? 'md:col-span-2 md:row-span-2 aspect-square' : 'aspect-square'}`}
                  onClick={() => setLightbox(i)}
                >
                  <img src={img.url} alt={img.caption || img.roomCategory || ''} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/30 transition-all duration-500 flex items-center justify-center">
                    <Maximize2 size={20} className="text-cream-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  {img.roomCategory && (
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-stone-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="label-sm text-cream-50">{img.roomCategory}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Before / After */}
      {project.beforeAfterImages?.length > 0 && (
        <section className="section-pad bg-cream-50">
          <div className="container-luxe">
            <RevealOnScroll>
              <p className="label-sm mb-4">Transformation</p>
              <h2 className="heading-md text-stone-900 mb-16">Before <em>&amp; After</em></h2>
            </RevealOnScroll>
            <div className="space-y-8">
              {project.beforeAfterImages.map((pair, i) => (
                <RevealOnScroll key={i} delay={i * 0.1}>
                  <BeforeAfterSlider before={pair.before} after={pair.after} label={pair.label} />
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Materials */}
      {project.materialsUsed?.length > 0 && (
        <section className="section-pad bg-stone-900">
          <div className="container-luxe">
            <RevealOnScroll>
              <p className="label-sm text-gold mb-4">Craft & Material</p>
              <h2 className="heading-md text-cream-50 mb-16">Materials <em>Used</em></h2>
            </RevealOnScroll>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-cream-50/10">
              {project.materialsUsed.map((mat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-stone-900 p-8 hover:bg-stone-800 transition-colors duration-300"
                >
                  <div className="w-8 h-px bg-gold mb-6" />
                  <h3 className="font-display text-xl text-cream-50 mb-3">{mat.name}</h3>
                  <p className="font-body text-sm text-cream-50/50 leading-relaxed">{mat.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonial */}
      {project.clientTestimonial?.text && (
        <section className="section-pad bg-cream-100">
          <div className="container-luxe max-w-4xl text-center">
            <RevealOnScroll>
              <div className="text-gold text-6xl font-display leading-none mb-8">"</div>
              <blockquote className="font-accent italic text-3xl md:text-4xl text-stone-800 leading-relaxed mb-10">
                {project.clientTestimonial.text}
              </blockquote>
              <div className="divider-gold mx-auto mb-6" />
              <p className="font-body text-stone-900">{project.clientTestimonial.clientName}</p>
              <p className="label-sm text-stone-500 mt-1">{project.clientTestimonial.clientTitle}</p>
            </RevealOnScroll>
          </div>
        </section>
      )}

      {/* Next project */}
      <section className="bg-stone-900">
        <div className="container-luxe py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          {adjacent.prev && (
            <Link to={`/projects/${adjacent.prev.slug}`} className="group flex items-center gap-4">
              <ArrowLeft size={20} className="text-gold group-hover:-translate-x-1 transition-transform" />
              <div>
                <p className="label-sm text-gold mb-1">Previous Project</p>
                <p className="font-display text-xl text-cream-50 group-hover:text-gold transition-colors">{adjacent.prev.title}</p>
              </div>
            </Link>
          )}
          <Link to="/projects" className="label-sm text-cream-50/40 hover:text-gold transition-colors tracking-ultra">ALL PROJECTS</Link>
          {adjacent.next && (
            <Link to={`/projects/${adjacent.next.slug}`} className="group flex items-center gap-4 text-right">
              <div>
                <p className="label-sm text-gold mb-1">Next Project</p>
                <p className="font-display text-xl text-cream-50 group-hover:text-gold transition-colors">{adjacent.next.title}</p>
              </div>
              <ArrowRight size={20} className="text-gold group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>
      </section>
    </PageTransition>
  )
}
