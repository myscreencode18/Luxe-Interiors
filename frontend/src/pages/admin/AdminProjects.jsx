import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Edit, Trash2, Eye, Star } from 'lucide-react'
import toast from 'react-hot-toast'
import { projectsApi } from '../../utils/api'

export default function AdminProjects() {
  const qc = useQueryClient()
  const { data, isLoading } = useQuery({
    queryKey: ['admin-projects'],
    queryFn: () => projectsApi.adminGetAll(),
  })

  const deleteMutation = useMutation({
    mutationFn: (id) => projectsApi.delete(id),
    onSuccess: () => { qc.invalidateQueries(['admin-projects']); toast.success('Project deleted') },
    onError: () => toast.error('Failed to delete'),
  })

  const toggleFeatured = useMutation({
    mutationFn: ({ id, featured }) => projectsApi.update(id, { featured }),
    onSuccess: () => qc.invalidateQueries(['admin-projects']),
  })

  const projects = data?.data?.data || []

  const confirmDelete = (id, title) => {
    if (window.confirm(`Delete "${title}"? This cannot be undone.`)) deleteMutation.mutate(id)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="font-body text-xs text-stone-400 tracking-widest uppercase mb-1">Content</p>
          <h1 className="font-display text-4xl text-stone-900 font-light">Projects</h1>
        </div>
        <Link to="/admin/projects/new" className="flex items-center gap-2 bg-gold text-cream-50 px-6 py-3 font-body text-xs tracking-widest uppercase hover:bg-gold-dark transition-colors">
          <Plus size={14} /> New Project
        </Link>
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => <div key={i} className="h-20 bg-cream-100 animate-pulse" />)}
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-24 bg-white border border-cream-200">
          <p className="font-display text-2xl text-stone-300 mb-4">No projects yet</p>
          <Link to="/admin/projects/new" className="btn-primary inline-flex">
            <span>Add Your First Project</span>
          </Link>
        </div>
      ) : (
        <div className="bg-white border border-cream-200 overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-cream-50 border-b border-cream-200">
            <div className="col-span-1" />
            <div className="col-span-5 font-body text-xs text-stone-400 tracking-widest uppercase">Project</div>
            <div className="col-span-2 font-body text-xs text-stone-400 tracking-widest uppercase">Category</div>
            <div className="col-span-2 font-body text-xs text-stone-400 tracking-widest uppercase">Status</div>
            <div className="col-span-2 font-body text-xs text-stone-400 tracking-widest uppercase text-right">Actions</div>
          </div>

          {projects.map((project, i) => (
            <motion.div
              key={project._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-cream-100 items-center hover:bg-cream-50/50 transition-colors"
            >
              {/* Thumbnail */}
              <div className="col-span-1">
                <div className="w-12 h-12 overflow-hidden bg-cream-200">
                  {project.heroImage && <img src={project.heroImage} alt="" className="w-full h-full object-cover" />}
                </div>
              </div>

              {/* Title */}
              <div className="col-span-5">
                <p className="font-display text-base text-stone-900">{project.title}</p>
                <p className="font-body text-xs text-stone-400">{project.location} · {project.year}</p>
              </div>

              {/* Category */}
              <div className="col-span-2">
                <span className="font-body text-xs text-stone-500 bg-cream-100 px-2 py-1">{project.category}</span>
              </div>

              {/* Status */}
              <div className="col-span-2 flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${project.status === 'published' ? 'bg-green-500' : 'bg-stone-300'}`} />
                <span className="font-body text-xs text-stone-500 capitalize">{project.status}</span>
              </div>

              {/* Actions */}
              <div className="col-span-2 flex items-center justify-end gap-2">
                <button
                  onClick={() => toggleFeatured.mutate({ id: project._id, featured: !project.featured })}
                  className={`p-2 transition-colors ${project.featured ? 'text-gold' : 'text-stone-300 hover:text-gold'}`}
                  title={project.featured ? 'Remove from featured' : 'Mark as featured'}
                >
                  <Star size={15} fill={project.featured ? 'currentColor' : 'none'} />
                </button>
                <Link to={`/projects/${project.slug}`} target="_blank"
                  className="p-2 text-stone-300 hover:text-gold transition-colors">
                  <Eye size={15} />
                </Link>
                <Link to={`/admin/projects/edit/${project._id}`}
                  className="p-2 text-stone-300 hover:text-gold transition-colors">
                  <Edit size={15} />
                </Link>
                <button onClick={() => confirmDelete(project._id, project.title)}
                  className="p-2 text-stone-300 hover:text-red-500 transition-colors">
                  <Trash2 size={15} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
