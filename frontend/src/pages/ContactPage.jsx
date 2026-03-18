import { useState } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { MapPin, Phone, Mail, Instagram, Linkedin, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { leadsApi } from '../utils/api'
import { PageTransition, RevealOnScroll } from '../components/common/ScrollToTop'

const initialForm = {
  name: '', email: '', phone: '', location: '',
  propertyType: '', propertySize: '', budgetRange: '', timeline: '', message: ''
}

export default function ContactPage() {
  const [form, setForm] = useState(initialForm)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handle = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.phone) return toast.error('Please fill required fields')
    setSubmitting(true)
    try {
      await leadsApi.create(form)
      setSubmitted(true)
      setForm(initialForm)
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass = "w-full bg-transparent border-b border-cream-200 focus:border-gold outline-none py-3 font-body text-sm text-stone-900 placeholder-stone-400 transition-colors duration-300"
  const labelClass = "label-sm text-stone-500 mb-2 block"
  const selectClass = `${inputClass} cursor-pointer`

  return (
    <PageTransition>
      <Helmet><title>Start a Project — Luxe Interiors</title></Helmet>

      {/* Hero */}
      <section className="pt-40 pb-20 bg-cream-50">
        <div className="container-luxe">
          <div className="grid lg:grid-cols-2 gap-20">
            <RevealOnScroll>
              <p className="label-sm mb-4">Get in Touch</p>
              <h1 className="heading-xl text-stone-900 mb-8">Start Your<br /><em className="text-gold">Project</em></h1>
              <p className="prose-luxe text-lg max-w-lg">
                Every great interior begins with a conversation. Tell us about your space and we'll explore what's possible together.
              </p>

              <div className="mt-16 space-y-6">
                {[
                  [MapPin, 'Studio 14, The Design Hub, Bandra West, Mumbai 400050'],
                  [Phone, '+91 98765 43210'],
                  [Mail, 'hello@luxeinteriors.in'],
                ].map(([Icon, text]) => (
                  <div key={text} className="flex items-start gap-4">
                    <Icon size={16} className="text-gold mt-1 shrink-0" />
                    <span className="font-body text-sm text-stone-600">{text}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-4 mt-10">
                {[Instagram, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 border border-cream-200 flex items-center justify-center text-stone-400 hover:border-gold hover:text-gold transition-all duration-300">
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </RevealOnScroll>

            {/* Map placeholder */}
            <RevealOnScroll delay={0.2}>
              <div className="aspect-[4/3] bg-cream-200 relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900" alt="Mumbai" className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-cream-50 p-6 shadow-xl text-center">
                    <MapPin size={24} className="text-gold mx-auto mb-2" />
                    <p className="font-display text-lg text-stone-900">Bandra West</p>
                    <p className="font-body text-xs text-stone-500">Mumbai, Maharashtra</p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* Inquiry form */}
      <section className="section-pad bg-cream-100">
        <div className="container-luxe">
          <RevealOnScroll>
            <p className="label-sm mb-4">Project Inquiry</p>
            <h2 className="heading-md text-stone-900 mb-4">Tell Us About<br /><em>Your Project</em></h2>
            <p className="prose-luxe mb-16 max-w-xl">The more detail you share, the better we can prepare for our first conversation.</p>
          </RevealOnScroll>

          {submitted ? (
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl mx-auto text-center py-20">
              <CheckCircle size={48} className="text-gold mx-auto mb-6" />
              <h3 className="heading-sm text-stone-900 mb-4">Inquiry Received</h3>
              <p className="prose-luxe mb-8">Thank you for reaching out. We typically respond within 24–48 hours to discuss next steps.</p>
              <button onClick={() => setSubmitted(false)} className="btn-ghost text-gold">
                Submit another inquiry →
              </button>
            </motion.div>
          ) : (
            <form onSubmit={submit} className="max-w-4xl">
              <div className="grid md:grid-cols-2 gap-x-16 gap-y-10 mb-12">
                {/* Personal */}
                <div>
                  <label className={labelClass}>Full Name <span className="text-gold">*</span></label>
                  <input name="name" value={form.name} onChange={handle} className={inputClass} placeholder="Your full name" required />
                </div>
                <div>
                  <label className={labelClass}>Email Address <span className="text-gold">*</span></label>
                  <input name="email" type="email" value={form.email} onChange={handle} className={inputClass} placeholder="your@email.com" required />
                </div>
                <div>
                  <label className={labelClass}>Phone Number <span className="text-gold">*</span></label>
                  <input name="phone" value={form.phone} onChange={handle} className={inputClass} placeholder="+91 00000 00000" required />
                </div>
                <div>
                  <label className={labelClass}>Project Location</label>
                  <input name="location" value={form.location} onChange={handle} className={inputClass} placeholder="City, neighbourhood" />
                </div>

                {/* Project details */}
                <div>
                  <label className={labelClass}>Property Type</label>
                  <select name="propertyType" value={form.propertyType} onChange={handle} className={selectClass}>
                    <option value="">Select type</option>
                    {['Apartment', 'Villa', 'Penthouse', 'Office', 'Retail', 'Hotel', 'Other'].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Property Size</label>
                  <input name="propertySize" value={form.propertySize} onChange={handle} className={inputClass} placeholder="e.g. 2200 sq ft" />
                </div>
                <div>
                  <label className={labelClass}>Budget Range</label>
                  <select name="budgetRange" value={form.budgetRange} onChange={handle} className={selectClass}>
                    <option value="">Select range</option>
                    {[['5L-15L', '₹5L – ₹15L'], ['15L-30L', '₹15L – ₹30L'], ['30L-60L', '₹30L – ₹60L'], ['60L-1Cr', '₹60L – ₹1Cr'], ['1Cr+', '₹1 Cr+']].map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Desired Timeline</label>
                  <select name="timeline" value={form.timeline} onChange={handle} className={selectClass}>
                    <option value="">Select timeline</option>
                    {['1-3 months', '3-6 months', '6-12 months', '12+ months'].map(o => <option key={o}>{o}</option>)}
                  </select>
                </div>
              </div>

              <div className="mb-14">
                <label className={labelClass}>Tell Us About Your Vision</label>
                <textarea name="message" value={form.message} onChange={handle} rows={5}
                  className={`${inputClass} resize-none`}
                  placeholder="Describe your dream space, current situation, key requirements, or anything else that will help us understand your project..." />
              </div>

              <button type="submit" disabled={submitting}
                className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed">
                <span>{submitting ? 'Sending...' : 'Submit Inquiry'}</span>
                {!submitting && (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                )}
              </button>
            </form>
          )}
        </div>
      </section>
    </PageTransition>
  )
}
