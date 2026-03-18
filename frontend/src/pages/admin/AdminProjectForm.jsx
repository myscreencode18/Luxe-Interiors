import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { ArrowLeft, Plus, X, Upload } from 'lucide-react'
import toast from 'react-hot-toast'
import { projectsApi, uploadApi } from '../../utils/api'

const INITIAL = {
  title: '', subtitle: '', category: 'Residential', location: '', size: '',
  year: new Date().getFullYear(), status: 'published', featured: false,
  heroImage: '', designStory: '', philosophy: '', budget: '', duration: '',
  tags: [], images: [], materialsUsed: [],
  clientTestimonial: { text: '', clientName: '', clientTitle: '' }
}

const inputClass = "w-full border border-cream-200 focus:border-gold outline-none px-4 py-3 font-body text-sm text-stone-900 placeholder-stone-300 transition-colors bg-white"
const labelClass = "font-body text-xs text-stone-500 tracking-widest uppercase mb-2 block"

export default function AdminProjectForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const qc = useQueryClient()
  const isEdit = !!id

  const [form, setForm] = useState(INITIAL)
  const [uploading, setUploading] = useState(false)
  const [tagInput, setTagInput] = useState('')

  const { data: existing } = useQuery({
    queryKey: ['project-edit', id],
    queryFn: () => projectsApi.adminGetAll().then(r => r.data.data.find(p => p._id === id)),
    enabled: isEdit,
  })

  useEffect(() => {
    if (existing) {
      setForm({ ...INITIAL, ...existing, clientTestimonial: existing.clientTestimonial || INITIAL.clientTestimonial })
    }
  }, [existing])

  const handle = (e) => {
    const { name, value, type, checked } = e.target
    setForm(p => ({ ...p, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleTestimonial = (e) => setForm(p => ({ ...p, clientTestimonial: { ...p.clientTestimonial, [e.target.name]: e.target.value } }))

  const addTag = () => {
    if (tagInput.trim() && !form.tags.includes(tagInput.trim())) {
      setForm(p => ({ ...p, tags: [...p.tags, tagInput.trim()] }))
      setTagInput('')
    }
  }

  const removeTag = (tag) => setForm(p => ({ ...p, tags: p.tags.filter(t => t !== tag) }))

  const addMaterial = () => setForm(p => ({ ...p, materialsUsed: [...p.materialsUsed, { name: '', description: '' }] }))
  const updateMaterial = (i, field, val) => setForm(p => {
    const arr = [...p.materialsUsed]; arr[i] = { ...arr[i], [field]: val }; return { ...p, materialsUsed: arr }
  })
  const removeMaterial = (i) => setForm(p => ({ ...p, materialsUsed: p.materialsUsed.filter((_, idx) => idx !== i) }))

  const uploadHero = async (e) => {
    const file = e.target.files[0]; if (!file) return
    setUploading(true)
    try {
      const fd = new FormData(); fd.append('image', file)
      const res = await uploadApi.single(fd)
      setForm(p => ({ ...p, heroImage: res.data.url }))
      toast.success('Hero image uploaded')
    } catch { toast.error('Upload failed') }
    finally { setUploading(false) }
  }

  const uploadGallery = async (e) => {
    const files = Array.from(e.target.files); if (!files.length) return
    setUploading(true)
    try {
      const fd = new FormData(); files.forEach(f => fd.append('images', f))
      const res = await uploadApi.multiple(fd)
      const newImgs = res.data.files.map(f => ({ url: f.url, caption: '', roomCategory: 'Living Room' }))
      setForm(p => ({ ...p, images: [...p.images, ...newImgs] }))
      toast.success(`${newImgs.length} images uploaded`)
    } catch { toast.error('Upload failed') }
    finally { setUploading(false) }
  }

  const removeImage = (i) => setForm(p => ({ ...p, images: p.images.filter((_, idx) => idx !== i) }))
  const updateImage = (i, field, val) => setForm(p => {
    const arr = [...p.images]; arr[i] = { ...arr[i], [field]: val }; return { ...p, images: arr }
  })

  const saveMutation = useMutation({
    mutationFn: (data) => isEdit ? projectsApi.update(id, data) : projectsApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries(['admin-projects'])
      toast.success(isEdit ? 'Project updated' : 'Project created')
      navigate('/admin/projects')
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Save failed'),
  })

  const submit = (e) => {
    e.preventDefault()
    if (!form.title || !form.heroImage) return toast.error('Title and hero image are required')
    saveMutation.mutate(form)
  }

  return (
    <div>
      <div className="flex items-center gap-4 mb-10">
        <button onClick={() => navigate('/admin/projects')} className="text-stone-400 hover:text-gold transition-colors">
          <ArrowLeft size={20} />
        </button>
        <div>
          <p className="font-body text-xs text-stone-400 tracking-widest uppercase mb-1">{isEdit ? 'Edit Project' : 'New Project'}</p>
          <h1 className="font-display text-4xl text-stone-900 font-light">{form.title || 'Untitled Project'}</h1>
        </div>
      </div>

      <form onSubmit={submit}>
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Basic Info */}
            <section className="bg-white border border-cream-200 p-8">
              <h2 className="font-display text-xl text-stone-900 mb-6">Project Details</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className={labelClass}>Project Title *</label>
                  <input name="title" value={form.title} onChange={handle} className={inputClass} placeholder="Bandra Penthouse" />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass}>Subtitle</label>
                  <input name="subtitle" value={form.subtitle} onChange={handle} className={inputClass} placeholder="A short evocative description" />
                </div>
                <div>
                  <label className={labelClass}>Location</label>
                  <input name="location" value={form.location} onChange={handle} className={inputClass} placeholder="Mumbai, Maharashtra" />
                </div>
                <div>
                  <label className={labelClass}>Size</label>
                  <input name="size" value={form.size} onChange={handle} className={inputClass} placeholder="3200 sq ft" />
                </div>
                <div>
                  <label className={labelClass}>Year</label>
                  <input name="year" type="number" value={form.year} onChange={handle} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Budget</label>
                  <input name="budget" value={form.budget} onChange={handle} className={inputClass} placeholder="₹1.2 Cr" />
                </div>
                <div>
                  <label className={labelClass}>Duration</label>
                  <input name="duration" value={form.duration} onChange={handle} className={inputClass} placeholder="8 months" />
                </div>
              </div>
            </section>

            {/* Design Story */}
            <section className="bg-white border border-cream-200 p-8">
              <h2 className="font-display text-xl text-stone-900 mb-6">Narrative</h2>
              <div className="space-y-6">
                <div>
                  <label className={labelClass}>Design Story</label>
                  <textarea name="designStory" value={form.designStory} onChange={handle} rows={5}
                    className={`${inputClass} resize-none`} placeholder="Tell the story behind this project..." />
                </div>
                <div>
                  <label className={labelClass}>Design Philosophy (Short)</label>
                  <input name="philosophy" value={form.philosophy} onChange={handle} className={inputClass} placeholder="Where the city meets the sky..." />
                </div>
              </div>
            </section>

            {/* Hero Image */}
            <section className="bg-white border border-cream-200 p-8">
              <h2 className="font-display text-xl text-stone-900 mb-6">Hero Image *</h2>
              {form.heroImage ? (
                <div className="relative aspect-video mb-4">
                  <img src={form.heroImage} alt="" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => setForm(p => ({ ...p, heroImage: '' }))}
                    className="absolute top-3 right-3 bg-stone-900/70 text-cream-50 p-1.5 hover:bg-red-600 transition-colors">
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <label className="border-2 border-dashed border-cream-200 hover:border-gold transition-colors p-12 flex flex-col items-center gap-3 cursor-pointer">
                  <Upload size={24} className="text-stone-300" />
                  <span className="font-body text-sm text-stone-400">Click to upload hero image</span>
                  <input type="file" accept="image/*" onChange={uploadHero} className="hidden" />
                </label>
              )}
              <div className="mt-4">
                <label className={labelClass}>Or enter image URL</label>
                <input name="heroImage" value={form.heroImage} onChange={handle} className={inputClass} placeholder="https://..." />
              </div>
            </section>

            {/* Gallery */}
            <section className="bg-white border border-cream-200 p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl text-stone-900">Gallery Images</h2>
                <label className="flex items-center gap-2 cursor-pointer text-gold font-body text-xs tracking-widest uppercase hover:opacity-70 transition-opacity">
                  <Upload size={14} /> Upload
                  <input type="file" accept="image/*" multiple onChange={uploadGallery} className="hidden" />
                </label>
              </div>
              <div className="grid grid-cols-3 gap-2 mb-4">
                {form.images.map((img, i) => (
                  <div key={i} className="relative aspect-square">
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                    <button type="button" onClick={() => removeImage(i)}
                      className="absolute top-1 right-1 bg-stone-900/70 text-cream-50 p-1 hover:bg-red-600 transition-colors">
                      <X size={10} />
                    </button>
                    <select value={img.roomCategory || ''} onChange={e => updateImage(i, 'roomCategory', e.target.value)}
                      className="absolute bottom-0 left-0 right-0 bg-stone-900/80 text-cream-50 text-xs py-1 px-2 outline-none">
                      {['Living Room', 'Kitchen', 'Bedroom', 'Bathroom', 'Dining', 'Exterior', 'Other'].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                ))}
                <label className="aspect-square border-2 border-dashed border-cream-200 hover:border-gold transition-colors flex items-center justify-center cursor-pointer">
                  <Plus size={20} className="text-stone-300" />
                  <input type="file" accept="image/*" multiple onChange={uploadGallery} className="hidden" />
                </label>
              </div>
            </section>

            {/* Materials */}
            <section className="bg-white border border-cream-200 p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl text-stone-900">Materials Used</h2>
                <button type="button" onClick={addMaterial} className="flex items-center gap-1 text-gold font-body text-xs tracking-widest uppercase">
                  <Plus size={14} /> Add
                </button>
              </div>
              <div className="space-y-4">
                {form.materialsUsed.map((mat, i) => (
                  <div key={i} className="grid grid-cols-5 gap-3 items-start">
                    <input value={mat.name} onChange={e => updateMaterial(i, 'name', e.target.value)}
                      className={`${inputClass} col-span-2`} placeholder="Material name" />
                    <input value={mat.description} onChange={e => updateMaterial(i, 'description', e.target.value)}
                      className={`${inputClass} col-span-2`} placeholder="Description" />
                    <button type="button" onClick={() => removeMaterial(i)} className="text-stone-300 hover:text-red-500 p-3">
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Testimonial */}
            <section className="bg-white border border-cream-200 p-8">
              <h2 className="font-display text-xl text-stone-900 mb-6">Client Testimonial</h2>
              <div className="space-y-4">
                <textarea name="text" value={form.clientTestimonial.text} onChange={handleTestimonial} rows={3}
                  className={`${inputClass} resize-none`} placeholder="Testimonial text..." />
                <div className="grid grid-cols-2 gap-4">
                  <input name="clientName" value={form.clientTestimonial.clientName} onChange={handleTestimonial}
                    className={inputClass} placeholder="Client name" />
                  <input name="clientTitle" value={form.clientTestimonial.clientTitle} onChange={handleTestimonial}
                    className={inputClass} placeholder="Client title / location" />
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Publish */}
            <section className="bg-white border border-cream-200 p-6">
              <h2 className="font-display text-lg text-stone-900 mb-4">Publish</h2>
              <div className="space-y-4">
                <div>
                  <label className={labelClass}>Status</label>
                  <select name="status" value={form.status} onChange={handle} className={inputClass}>
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Category</label>
                  <select name="category" value={form.category} onChange={handle} className={inputClass}>
                    {['Residential', 'Commercial', 'Hospitality', 'Office'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" name="featured" checked={form.featured} onChange={handle} className="accent-gold w-4 h-4" />
                  <span className="font-body text-sm text-stone-600">Featured on homepage</span>
                </label>
              </div>
              <button type="submit" disabled={saveMutation.isPending || uploading}
                className="w-full mt-6 bg-gold text-cream-50 py-3 font-body text-xs tracking-widest uppercase hover:bg-gold-dark transition-colors disabled:opacity-60">
                {saveMutation.isPending ? 'Saving...' : isEdit ? 'Update Project' : 'Publish Project'}
              </button>
            </section>

            {/* Tags */}
            <section className="bg-white border border-cream-200 p-6">
              <h2 className="font-display text-lg text-stone-900 mb-4">Tags</h2>
              <div className="flex gap-2 mb-3">
                <input value={tagInput} onChange={e => setTagInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag())}
                  className={`${inputClass} flex-1`} placeholder="Add tag..." />
                <button type="button" onClick={addTag} className="px-3 bg-cream-100 hover:bg-gold hover:text-cream-50 transition-colors">
                  <Plus size={14} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {form.tags.map(tag => (
                  <span key={tag} className="flex items-center gap-1 bg-cream-100 px-3 py-1 font-body text-xs text-stone-600">
                    {tag}
                    <button type="button" onClick={() => removeTag(tag)}><X size={10} /></button>
                  </span>
                ))}
              </div>
            </section>

            {uploading && (
              <div className="bg-gold/10 border border-gold/20 p-4 text-center">
                <p className="font-body text-sm text-gold">Uploading images...</p>
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  )
}
