import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { PageTransition, RevealOnScroll } from '../components/common/ScrollToTop'

const steps = [
  {
    num: '01', title: 'Consultation', duration: '1–2 weeks',
    description: 'Every project begins with deep listening. We spend time understanding not just your brief, but how you live — your routines, your aesthetic instincts, what you love and what you don\'t.',
    activities: ['Site visit and measurement', 'Lifestyle discovery session', 'Budget framework discussion', 'Preliminary project scope', 'Timeline mapping'],
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900',
  },
  {
    num: '02', title: 'Concept Design', duration: '2–4 weeks',
    description: 'We translate our conversations into a visual direction. Mood boards, spatial sketches, material palettes — a curated presentation of the feeling we\'re creating together.',
    activities: ['Mood board creation', 'Concept narrative', 'Initial space plans', 'Material direction', 'Reference imagery'],
    image: 'https://images.unsplash.com/photo-1560448075-cbc16bb4af8e?w=900',
  },
  {
    num: '03', title: 'Design Development', duration: '4–8 weeks',
    description: 'The concept becomes a detailed design. Every furniture piece is specified, every material confirmed, every light planned. Nothing is left to chance.',
    activities: ['Detailed drawings & 3D visuals', 'Furniture schedule', 'Material specifications', 'Lighting design', 'Custom millwork drawings'],
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=900',
  },
  {
    num: '04', title: 'Execution', duration: 'Variable by project',
    description: 'Our site team manages the transformation with the same attention to craft that defines our design process. Weekly updates, quality checks, and proactive problem-solving.',
    activities: ['Contractor coordination', 'Weekly site inspections', 'Material delivery management', 'Quality control checks', 'Client progress updates'],
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=900',
  },
  {
    num: '05', title: 'Styling & Handover', duration: '1–2 weeks',
    description: 'The final act. Art curation, accessory placement, soft furnishings, flowers — the details that make a designed space feel truly inhabited.',
    activities: ['Art placement & curation', 'Soft furnishing styling', 'Accessory arrangement', 'Professional photography', 'Defect inspection & sign-off'],
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900',
  },
]

export default function ProcessPage() {
  return (
    <PageTransition>
      <Helmet><title>Our Process — Luxe Interiors</title></Helmet>

      {/* Hero */}
      <section className="pt-40 pb-24 bg-cream-50">
        <div className="container-luxe">
          <RevealOnScroll>
            <p className="label-sm mb-4">How We Work</p>
            <h1 className="heading-xl text-stone-900 mb-8">A Process Built<br />for <em className="text-gold">Trust</em></h1>
            <p className="prose-luxe max-w-2xl text-lg">
              Premium clients deserve a design process that's transparent, collaborative, and anchored in craft. Every Luxe Interiors project moves through five carefully considered phases — each designed to protect your investment and exceed your expectations.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-cream-50">
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="border-t border-cream-200"
          >
            <div className="container-luxe py-24">
              <div className={`grid lg:grid-cols-2 gap-20 items-start ${i % 2 !== 0 ? '' : ''}`}>
                <div className={i % 2 !== 0 ? 'lg:order-2' : ''}>
                  <div className="flex items-start gap-6 mb-8">
                    <span className="font-display text-7xl font-light text-cream-200 leading-none shrink-0">{step.num}</span>
                    <div>
                      <h2 className="heading-md text-stone-900">{step.title}</h2>
                      <p className="label-sm text-gold mt-2">{step.duration}</p>
                    </div>
                  </div>
                  <p className="prose-luxe text-lg leading-loose mb-10">{step.description}</p>
                  <div>
                    <p className="label-sm mb-4 text-stone-500">What Happens</p>
                    <ul className="space-y-3">
                      {step.activities.map((act, j) => (
                        <li key={j} className="flex items-center gap-3 font-body text-sm text-stone-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                          {act}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className={`img-zoom aspect-[4/3] ${i % 2 !== 0 ? 'lg:order-1' : ''}`}>
                  <img src={step.image} alt={step.title} className="w-full h-full object-cover" loading="lazy" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* FAQ strip */}
      <section className="section-pad bg-stone-900">
        <div className="container-luxe">
          <RevealOnScroll>
            <p className="label-sm text-gold mb-4">Common Questions</p>
            <h2 className="heading-md text-cream-50 mb-16">What Clients <em>Ask</em></h2>
          </RevealOnScroll>
          <div className="grid md:grid-cols-2 gap-12">
            {[
              ['How long does a typical project take?', 'Most residential projects take between 4–12 months depending on size and complexity. Turnkey projects can extend to 18 months. We\'ll give you a precise timeline after our initial site visit.'],
              ['What is your minimum project budget?', 'We work with residential projects from ₹15L and commercial from ₹30L. For smaller budgets, our consultation service is designed specifically for you.'],
              ['Do you work outside Mumbai?', 'Yes. We have active projects in Delhi, Bengaluru, Jaipur, and Hyderabad. We travel to client sites for key milestones and work with trusted local contractors.'],
              ['Can I supply my own furniture?', 'Absolutely. We can work with pieces you already own or love. Our job is to create a cohesive space, not to replace what already has meaning for you.'],
            ].map(([q, a]) => (
              <RevealOnScroll key={q}>
                <div>
                  <h3 className="font-display text-xl text-cream-50 mb-3">{q}</h3>
                  <p className="font-body text-sm text-cream-50/60 leading-relaxed">{a}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-cream-100 text-center">
        <div className="container-luxe">
          <RevealOnScroll>
            <h2 className="heading-lg text-stone-900 mb-6">Ready to Begin?</h2>
            <Link to="/contact" className="btn-primary">
              <span>Start Your Project</span>
            </Link>
          </RevealOnScroll>
        </div>
      </section>
    </PageTransition>
  )
}
