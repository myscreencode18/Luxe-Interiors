import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { RevealOnScroll } from '../common/ScrollToTop'

export function PhilosophySection() {
  return (
    <section className="section-pad bg-stone-900 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
        <div className="font-display text-[20rem] font-light text-cream-50 leading-none select-none">L</div>
      </div>

      <div className="container-luxe relative z-10">
        <div className="max-w-4xl">
          <RevealOnScroll>
            <p className="label-sm text-gold mb-8">Our Philosophy</p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <blockquote className="font-display text-3xl md:text-5xl lg:text-6xl font-light text-cream-50 leading-tight">
              "We design homes that reflect the people who live in them — blending
              <em className="text-gold"> timeless materials</em> with contemporary sensibilities."
            </blockquote>
          </RevealOnScroll>
          <RevealOnScroll delay={0.3}>
            <div className="flex items-center gap-4 mt-12">
              <div className="divider-gold" />
              <p className="font-accent italic text-cream-50/60">Priya Mehta, Design Principal</p>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  )
}

export function StatsSection() {
  const stats = [
    { value: '120+', label: 'Projects Delivered' },
    { value: '₹180 Cr', label: 'Total Project Value' },
    { value: '8', label: 'Years of Excellence' },
    { value: '98%', label: 'Client Satisfaction' },
  ]

  return (
    <section className="py-20 bg-cream-100 border-y border-cream-200">
      <div className="container-luxe">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="text-center"
            >
              <div className="font-display text-4xl md:text-5xl font-light text-stone-900">{stat.value}</div>
              <p className="label-sm mt-2 text-stone-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ProcessPreview() {
  const steps = [
    { num: '01', title: 'Consultation', desc: 'Understanding your lifestyle and vision' },
    { num: '02', title: 'Concept Design', desc: 'Mood boards, layouts & direction' },
    { num: '03', title: 'Development', desc: 'Materials, furniture & detailed drawings' },
    { num: '04', title: 'Execution', desc: 'On-site supervision & quality control' },
    { num: '05', title: 'Styling', desc: 'Final touches, art & photography' },
  ]

  return (
    <section className="section-pad bg-cream-50">
      <div className="container-luxe">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <RevealOnScroll>
            <p className="label-sm mb-4">How We Work</p>
            <h2 className="heading-lg text-stone-900 mb-6">A Process Built<br /><em>for Trust</em></h2>
            <p className="prose-luxe mb-10">
              Premium clients deserve a design process that's transparent, collaborative, and anchored in craft. Every project moves through five carefully considered phases.
            </p>
            <Link to="/process" className="btn-ghost text-stone-600 hover:text-gold group">
              <span>See Full Process</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </RevealOnScroll>

          <div className="space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.77, 0, 0.175, 1] }}
                className="flex gap-8 py-6 border-b border-cream-200 group cursor-default"
              >
                <span className="font-display text-4xl font-light text-cream-200 group-hover:text-gold transition-colors duration-300 shrink-0 w-12">
                  {step.num}
                </span>
                <div>
                  <h3 className="font-display text-xl font-light text-stone-900">{step.title}</h3>
                  <p className="font-body text-sm text-stone-500 mt-1">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function DesignerPreview() {
  return (
    <section className="section-pad bg-cream-100">
      <div className="container-luxe">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <RevealOnScroll>
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=85"
                alt="Priya Mehta - Design Principal"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-stone-900/80 to-transparent">
                <p className="font-display text-xl text-cream-50">Priya Mehta</p>
                <p className="label-sm text-gold mt-1">Design Principal & Founder</p>
              </div>
            </div>
          </RevealOnScroll>

          <div>
            <RevealOnScroll delay={0.1}>
              <p className="label-sm mb-4">Meet the Designer</p>
              <h2 className="heading-lg text-stone-900 mb-8">Taste is a<br /><em>Point of View</em></h2>
              <div className="space-y-5 prose-luxe">
                <p>With over 8 years designing for India's most discerning families, Priya Mehta has built a practice defined by restraint, materiality, and a deep respect for how people actually live.</p>
                <p>Trained at the Parsons School of Design in New York, she returned to India with a vision: to create interiors that feel rooted yet refined — spaces where every choice is intentional.</p>
                <p>Her work has been featured in Architectural Digest India, Elle Decor, and House Beautiful.</p>
              </div>
              <div className="flex gap-8 mt-10">
                {[['AD India', 'Publication'], ['Elle Decor', 'Featured'], ['2023', "Designer of the Year"]].map(([val, label]) => (
                  <div key={label}>
                    <div className="font-display text-xl text-stone-900">{val}</div>
                    <p className="label-sm mt-1 text-stone-500">{label}</p>
                  </div>
                ))}
              </div>
              <Link to="/about" className="btn-ghost text-stone-600 hover:text-gold group mt-10 inline-flex">
                <span>Full Story</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  )
}

export function TestimonialsSection() {
  const testimonials = [
    { text: 'Priya understood our vision from day one. The result is a home that feels like us — effortlessly beautiful and deeply personal.', name: 'Rohit & Meera Sharma', title: 'Business Family, Mumbai' },
    { text: 'Walking into this house feels like stepping into a story. Every corner has a detail to discover.', name: 'Vikram Malhotra', title: 'Industrialist, Delhi' },
    { text: 'The Luxe Interiors team transformed our office into a space that genuinely energizes our team. Best investment we made.', name: 'Ananya Krishnan', title: 'Tech Founder, Bengaluru' },
  ]

  return (
    <section className="section-pad bg-stone-900">
      <div className="container-luxe">
        <RevealOnScroll>
          <p className="label-sm text-gold mb-4 text-center">Client Stories</p>
          <h2 className="heading-lg text-cream-50 text-center mb-20">What Clients <em>Say</em></h2>
        </RevealOnScroll>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.8 }}
              className="p-10 border border-cream-50/10 hover:border-gold/30 transition-colors duration-500"
            >
              <div className="text-gold text-4xl font-display mb-6">"</div>
              <p className="font-accent italic text-cream-50/80 text-lg leading-relaxed mb-8">{t.text}</p>
              <div className="divider-gold mb-4" />
              <p className="font-body text-sm text-cream-50">{t.name}</p>
              <p className="label-sm text-cream-50/40 mt-1">{t.title}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CTASection() {
  return (
    <section className="section-pad bg-cream-50">
      <div className="container-luxe text-center">
        <RevealOnScroll>
          <p className="label-sm mb-6">Ready to Begin?</p>
          <h2 className="heading-xl text-stone-900 mb-8">
            Let's Create Something<br /><em className="text-gold">Extraordinary</em>
          </h2>
          <p className="prose-luxe max-w-xl mx-auto mb-12">
            Every exceptional space begins with a conversation. Tell us about your project and we'll explore what's possible together.
          </p>
          <Link to="/contact" className="btn-primary">
            <span>Start Your Project</span>
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  )
}
