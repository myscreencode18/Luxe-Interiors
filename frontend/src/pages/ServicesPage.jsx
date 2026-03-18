import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Check, ArrowRight } from 'lucide-react'
import { servicesApi } from '../utils/api'
import { PageTransition, RevealOnScroll } from '../components/common/ScrollToTop'

const fallbackServices = [
  {
    _id: '1', title: 'Residential Interior Design',
    shortDescription: 'Complete design solutions for homes that reflect who you are.',
    scope: ['Space planning & layout', 'Concept development', 'Material & furniture selection', 'Lighting design', 'Custom millwork', 'Execution supervision'],
    timeline: '4–12 months', budgetRange: '₹15L – ₹2Cr+',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900',
  },
  {
    _id: '2', title: 'Commercial Interior Design',
    shortDescription: 'Brand-aligned environments that inspire performance.',
    scope: ['Brand analysis', 'Space planning', 'Furniture specifications', 'Lighting design', 'AV integration', 'Wayfinding'],
    timeline: '3–8 months', budgetRange: '₹30L – ₹5Cr+',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=900',
  },
  {
    _id: '3', title: 'Turnkey Projects',
    shortDescription: 'Design through delivery — completely hands-off for you.',
    scope: ['Complete design', 'All vendor procurement', 'Project management', 'Quality control', 'Move-in ready handover'],
    timeline: '6–18 months', budgetRange: '₹50L – ₹5Cr+',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=900',
  },
  {
    _id: '4', title: 'Design Consultation',
    shortDescription: 'Expert guidance for your self-managed projects.',
    scope: ['Site visit & assessment', 'Concept direction', 'Material recommendations', 'Vendor referrals', 'Styling guidance'],
    timeline: '1–4 weeks', budgetRange: '₹25,000 – ₹2L',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900',
  },
]

export default function ServicesPage() {
  const { data } = useQuery({ queryKey: ['services'], queryFn: () => servicesApi.getAll() })
  const services = data?.data?.data || fallbackServices

  return (
    <PageTransition>
      <Helmet><title>Services — Luxe Interiors</title></Helmet>

      {/* Header */}
      <section className="pt-40 pb-24 bg-stone-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 flex items-center justify-end">
          <span className="font-display text-[30rem] font-light text-cream-50 leading-none select-none">S</span>
        </div>
        <div className="container-luxe relative z-10">
          <RevealOnScroll>
            <p className="label-sm text-gold mb-4">What We Do</p>
            <h1 className="heading-xl text-cream-50">Our <em>Services</em></h1>
            <p className="prose-luxe text-cream-50/60 max-w-xl mt-6">
              Tailored design solutions for every kind of space and every kind of dream.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Services list */}
      <section className="bg-cream-50">
        {services.map((service, i) => (
          <motion.div
            key={service._id}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className={`border-b border-cream-200 ${i % 2 === 0 ? 'bg-cream-50' : 'bg-cream-100'}`}
          >
            <div className="container-luxe py-24">
              <div className={`grid lg:grid-cols-2 gap-20 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={i % 2 !== 0 ? 'lg:order-2' : ''}>
                  <p className="label-sm mb-4">0{i + 1}</p>
                  <h2 className="heading-md text-stone-900 mb-6">{service.title}</h2>
                  <p className="prose-luxe mb-10">{service.shortDescription || service.fullDescription}</p>

                  {service.scope?.length > 0 && (
                    <div className="mb-10">
                      <p className="label-sm mb-4 text-stone-600">Scope of Work</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.scope.map((item, j) => (
                          <div key={j} className="flex items-start gap-3">
                            <Check size={14} className="text-gold mt-1 shrink-0" />
                            <span className="font-body text-sm text-stone-600">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-10 mb-10">
                    {service.timeline && (
                      <div>
                        <p className="label-sm mb-1">Timeline</p>
                        <p className="font-display text-lg text-stone-900">{service.timeline}</p>
                      </div>
                    )}
                    {service.budgetRange && (
                      <div>
                        <p className="label-sm mb-1">Investment</p>
                        <p className="font-display text-lg text-stone-900">{service.budgetRange}</p>
                      </div>
                    )}
                  </div>

                  <Link to="/contact" className="btn-primary">
                    <span>Enquire About This Service</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>

                <div className={`img-zoom aspect-[4/3] ${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
                  {service.image ? (
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover" loading="lazy" />
                  ) : (
                    <div className="w-full h-full bg-cream-200" />
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* CTA */}
      <section className="py-24 bg-gold text-center">
        <div className="container-luxe">
          <RevealOnScroll>
            <h2 className="heading-lg text-cream-50 mb-4">Not Sure Where to Start?</h2>
            <p className="font-body text-cream-50/80 mb-10 max-w-xl mx-auto">
              Book a 30-minute consultation and we'll guide you to the right service for your project.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-4 border border-cream-50 text-cream-50 font-body text-xs tracking-widest uppercase hover:bg-cream-50 hover:text-gold transition-all duration-300">
              <span>Book a Consultation</span>
            </Link>
          </RevealOnScroll>
        </div>
      </section>
    </PageTransition>
  )
}
