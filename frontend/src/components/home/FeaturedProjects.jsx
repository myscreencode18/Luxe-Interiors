import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { projectsApi } from '../../utils/api'
import { RevealOnScroll } from '../common/ScrollToTop'

const fallbackProjects = [
  { _id: '1', slug: 'bandra-penthouse', title: 'Bandra Penthouse', category: 'Residential', location: 'Mumbai', heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900', subtitle: 'A modern sanctuary above the city' },
  { _id: '2', slug: 'delhi-farm-villa', title: 'Delhi Farm Villa', category: 'Residential', location: 'New Delhi', heroImage: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=900', subtitle: 'Old-world grandeur, contemporary comfort' },
  { _id: '3', slug: 'jaipur-boutique-hotel', title: 'Jaipur Boutique Hotel', category: 'Hospitality', location: 'Jaipur', heroImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900', subtitle: 'A palace reimagined' },
]

export default function FeaturedProjects() {
  const { data } = useQuery({
    queryKey: ['featured-projects'],
    queryFn: () => projectsApi.getAll({ featured: true, limit: 3 }),
  })

  const projects = data?.data?.data || fallbackProjects

  return (
    <section className="section-pad bg-cream-50">
      <div className="container-luxe">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <RevealOnScroll>
              <p className="label-sm mb-4">Selected Work</p>
              <h2 className="heading-lg text-stone-900">Signature<br /><em>Projects</em></h2>
            </RevealOnScroll>
          </div>
          <RevealOnScroll delay={0.2}>
            <Link to="/projects" className="btn-ghost text-stone-600 hover:text-gold group">
              <span>View All Projects</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </RevealOnScroll>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {projects.map((project, i) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1], delay: i * 0.15 }}
            >
              <Link to={`/projects/${project.slug}`} className="project-card block aspect-[3/4]">
                <div className="img-zoom w-full h-full">
                  <img src={project.heroImage} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="project-card-overlay">
                  <div className="project-card-content">
                    <p className="label-sm text-gold mb-2">{project.category} · {project.location}</p>
                    <h3 className="font-display text-2xl text-cream-50 font-light">{project.title}</h3>
                    {project.subtitle && <p className="font-body text-sm text-cream-50/70 mt-2">{project.subtitle}</p>}
                    <div className="flex items-center gap-2 mt-4 text-gold">
                      <span className="font-body text-xs tracking-widest uppercase">View Project</span>
                      <ArrowRight size={12} />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
