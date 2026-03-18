import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { ArrowRight } from 'lucide-react'
import { projectsApi } from '../utils/api'
import { PageTransition, RevealOnScroll } from '../components/common/ScrollToTop'

const categories = ['All', 'Residential', 'Commercial', 'Hospitality', 'Office']

const fallback = [
  { _id: '1', slug: 'bandra-penthouse', title: 'Bandra Penthouse', category: 'Residential', location: 'Mumbai', year: 2023, heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900', subtitle: 'A modern sanctuary above the city' },
  { _id: '2', slug: 'delhi-farm-villa', title: 'Delhi Farm Villa', category: 'Residential', location: 'New Delhi', year: 2023, heroImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=900', subtitle: 'Old-world grandeur, contemporary comfort' },
  { _id: '3', slug: 'jaipur-boutique-hotel', title: 'Jaipur Boutique Hotel', category: 'Hospitality', location: 'Jaipur', year: 2022, heroImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900', subtitle: 'A palace reimagined' },
  { _id: '4', slug: 'bengaluru-tech-office', title: 'Bengaluru Tech Office', category: 'Commercial', location: 'Bengaluru', year: 2023, heroImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=900', subtitle: 'Where innovation feels like home' },
]

export default function ProjectsPage() {
  const [active, setActive] = useState('All')

  const { data, isLoading } = useQuery({
    queryKey: ['projects', active],
    queryFn: () => projectsApi.getAll({ category: active, limit: 50 }),
  })

  const projects = data?.data?.data || fallback
  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)

  return (
    <PageTransition>
      <Helmet><title>Projects — Luxe Interiors</title></Helmet>

      {/* Page header */}
      <section className="pt-40 pb-20 bg-stone-900">
        <div className="container-luxe">
          <RevealOnScroll>
            <p className="label-sm text-gold mb-4">Portfolio</p>
            <h1 className="heading-xl text-cream-50">Our <em>Work</em></h1>
          </RevealOnScroll>
        </div>
      </section>

      {/* Filter tabs */}
      <div className="sticky top-20 z-30 bg-cream-50/95 backdrop-blur-md border-b border-cream-200">
        <div className="container-luxe">
          <div className="flex items-center gap-0 overflow-x-auto scrollbar-hide py-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`shrink-0 px-6 py-4 font-body text-xs tracking-widest uppercase transition-all duration-300 border-b-2 ${
                  active === cat
                    ? 'text-gold border-gold'
                    : 'text-stone-500 border-transparent hover:text-stone-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects grid */}
      <section className="section-pad bg-cream-50">
        <div className="container-luxe">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="aspect-[3/4] bg-cream-200 animate-pulse" />
              ))}
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
              <AnimatePresence mode="popLayout">
                {filtered.map((project, i) => (
                  <motion.div
                    key={project._id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                  >
                    <Link to={`/projects/${project.slug}`} className="project-card block aspect-[3/4]">
                      <div className="img-zoom w-full h-full">
                        <img src={project.heroImage} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
                      </div>
                      <div className="project-card-overlay">
                        <div className="project-card-content">
                          <p className="label-sm text-gold mb-2">{project.category} · {project.year}</p>
                          <h3 className="font-display text-2xl text-cream-50 font-light">{project.title}</h3>
                          <p className="font-body text-sm text-cream-50/70 mt-1">{project.location}</p>
                          <div className="flex items-center gap-2 mt-4 text-gold">
                            <span className="font-body text-xs tracking-widest uppercase">View Project</span>
                            <ArrowRight size={12} />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {!isLoading && filtered.length === 0 && (
            <div className="text-center py-32">
              <p className="font-display text-2xl text-stone-400">No projects in this category yet.</p>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  )
}
