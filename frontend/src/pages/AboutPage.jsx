import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageTransition, RevealOnScroll } from '../components/common/ScrollToTop'

const awards = [
  { year: '2023', title: 'Designer of the Year', body: 'Elle Decor India Awards' },
  { year: '2022', title: 'Best Residential Project', body: 'Interior Design Society India' },
  { year: '2021', title: 'Emerging Studio of the Year', body: 'Architectural Digest India' },
  { year: '2020', title: 'Best Commercial Interior', body: 'FOAID Awards' },
]

const publications = [
  { name: 'Architectural Digest India', issues: '6 features' },
  { name: 'Elle Decor India', issues: '4 covers' },
  { name: 'House Beautiful India', issues: '8 features' },
  { name: 'Vogue Living', issues: '2 features' },
]

const team = [
  { name: 'Priya Mehta', role: 'Design Principal & Founder', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600' },
  { name: 'Arjun Kapoor', role: 'Senior Designer', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600' },
  { name: 'Sana Sheikh', role: 'Interior Architect', img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600' },
  { name: 'Rahul Nair', role: 'Project Manager', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600' },
]

export default function AboutPage() {
  return (
    <PageTransition>
      <Helmet><title>About — Luxe Interiors Studio</title></Helmet>

      {/* Hero */}
      <section className="relative h-[70vh] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920" alt="Studio" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-stone-900/60" />
        <div className="absolute inset-0 flex flex-col justify-end container-luxe pb-20">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }}>
            <p className="label-sm text-gold mb-4">About Us</p>
            <h1 className="heading-xl text-cream-50">The Studio <em>Story</em></h1>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-pad bg-cream-50">
        <div className="container-luxe">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <RevealOnScroll>
              <p className="label-sm mb-4">Our Philosophy</p>
              <h2 className="heading-lg text-stone-900 mb-8">Homes That Reflect <em>Who You Are</em></h2>
              <div className="space-y-5 prose-luxe">
                <p>Luxe Interiors was founded in 2016 with a singular conviction: that the spaces we inhabit should feel like an honest extension of the people who live in them.</p>
                <p>We reject the notion of design as decoration. For us, great interior design is about understanding a person's relationship with light, with texture, with memory — and then building a space that holds all of that beautifully.</p>
                <p>Our work spans Mumbai penthouses, Rajasthan heritage properties, corporate campuses in Bengaluru, and boutique hotels across India. What unites it all is an obsession with craft and a deep respect for materials.</p>
              </div>
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
              <div className="grid grid-cols-2 gap-2">
                <div className="img-zoom aspect-[4/5]">
                  <img src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=600" alt="" className="w-full h-full object-cover" />
                </div>
                <div className="img-zoom aspect-[4/5] mt-10">
                  <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600" alt="" className="w-full h-full object-cover" />
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Designer story */}
      <section className="section-pad bg-stone-900">
        <div className="container-luxe">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <RevealOnScroll>
              <div className="relative">
                <div className="img-zoom aspect-[3/4] max-w-md">
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800" alt="Priya Mehta" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-gold p-8 max-w-xs hidden lg:block">
                  <p className="font-display text-4xl text-cream-50 leading-none">8+</p>
                  <p className="label-sm text-cream-50/70 mt-1">Years of Craft</p>
                </div>
              </div>
            </RevealOnScroll>
            <div>
              <RevealOnScroll delay={0.1}>
                <p className="label-sm text-gold mb-4">Meet the Principal</p>
                <h2 className="heading-lg text-cream-50 mb-8">Priya <em>Mehta</em></h2>
                <div className="space-y-5 text-cream-50/70 font-body leading-relaxed">
                  <p>Trained at the Parsons School of Design in New York and the National Institute of Design in Ahmedabad, Priya returned to India with a vision shaped by both global modernism and the richness of Indian craft traditions.</p>
                  <p>She has spent eight years building a practice defined by restraint, materiality, and an ability to listen — not just to clients, but to the spaces themselves. Her work begins in conversation and ends in craft.</p>
                  <p>When she's not designing, Priya mentors emerging Indian designers through the Design Foundation's fellowship programme.</p>
                </div>
                <div className="grid grid-cols-3 gap-8 mt-12">
                  {[['120+', 'Projects'], ['₹180 Cr', 'Project Value'], ['4', 'Coveted Awards']].map(([val, label]) => (
                    <div key={label}>
                      <div className="font-display text-3xl text-cream-50">{val}</div>
                      <p className="label-sm text-gold mt-1">{label}</p>
                    </div>
                  ))}
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-pad bg-cream-100">
        <div className="container-luxe">
          <RevealOnScroll>
            <p className="label-sm mb-4">The People</p>
            <h2 className="heading-lg text-stone-900 mb-16">Meet the <em>Team</em></h2>
          </RevealOnScroll>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7 }}
              >
                <div className="img-zoom aspect-[3/4] mb-5">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                </div>
                <h3 className="font-display text-xl text-stone-900">{member.name}</h3>
                <p className="label-sm text-gold mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="section-pad bg-cream-50">
        <div className="container-luxe">
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <RevealOnScroll>
                <p className="label-sm mb-4">Recognition</p>
                <h2 className="heading-md text-stone-900 mb-12">Awards & <em>Accolades</em></h2>
              </RevealOnScroll>
              <div className="space-y-0">
                {awards.map((award, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    className="flex gap-8 py-6 border-b border-cream-200 group"
                  >
                    <span className="font-display text-sm text-gold shrink-0 w-12">{award.year}</span>
                    <div>
                      <h4 className="font-display text-lg text-stone-900">{award.title}</h4>
                      <p className="font-body text-sm text-stone-500">{award.body}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div>
              <RevealOnScroll delay={0.2}>
                <p className="label-sm mb-4">Press</p>
                <h2 className="heading-md text-stone-900 mb-12">As Seen <em>In</em></h2>
              </RevealOnScroll>
              <div className="grid grid-cols-2 gap-2">
                {publications.map((pub, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-8 border border-cream-200 hover:border-gold transition-colors duration-300 group"
                  >
                    <h4 className="font-display text-lg text-stone-900 group-hover:text-gold transition-colors">{pub.name}</h4>
                    <p className="label-sm text-stone-400 mt-2">{pub.issues}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-stone-900 text-center">
        <div className="container-luxe">
          <RevealOnScroll>
            <h2 className="heading-lg text-cream-50 mb-6">Ready to Work <em>Together?</em></h2>
            <p className="prose-luxe text-cream-50/60 max-w-xl mx-auto mb-10">Every exceptional space begins with a conversation. Let's explore what's possible.</p>
            <Link to="/contact" className="btn-primary border-gold text-gold hover:text-cream-50">
              <span>Start Your Project</span>
            </Link>
          </RevealOnScroll>
        </div>
      </section>
    </PageTransition>
  )
}
