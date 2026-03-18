import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FolderOpen, Users, TrendingUp, Plus, ArrowRight } from 'lucide-react'
import { leadsApi } from '../../utils/api'
import { useAuthStore } from '../../context/authStore'

const statusColors = {
  new: 'bg-blue-100 text-blue-700',
  contacted: 'bg-yellow-100 text-yellow-700',
  qualified: 'bg-green-100 text-green-700',
  closed: 'bg-stone-100 text-stone-500',
}

export default function AdminDashboard() {
  const { user } = useAuthStore()
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: () => leadsApi.getStats(),
  })

  const stats = data?.data?.data || {}
  const recentLeads = stats.recentLeads || []

  const cards = [
    { label: 'Total Projects', value: stats.totalProjects ?? '—', icon: FolderOpen, color: 'bg-blue-50 text-blue-600' },
    { label: 'Published', value: stats.publishedProjects ?? '—', icon: TrendingUp, color: 'bg-green-50 text-green-600' },
    { label: 'Total Inquiries', value: stats.totalLeads ?? '—', icon: Users, color: 'bg-amber-50 text-amber-600' },
    { label: 'New Leads', value: stats.newLeads ?? '—', icon: Users, color: 'bg-red-50 text-red-600' },
  ]

  return (
    <div>
      <div className="mb-10">
        <p className="font-body text-sm text-stone-400 tracking-widest uppercase mb-1">Dashboard</p>
        <h1 className="font-display text-4xl text-stone-900 font-light">Welcome, {user?.name?.split(' ')[0] || 'Admin'}</h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {cards.map((card, i) => (
          <motion.div key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white border border-cream-200 p-6 rounded-none"
          >
            <div className={`w-10 h-10 rounded-full ${card.color} flex items-center justify-center mb-4`}>
              <card.icon size={18} />
            </div>
            <div className="font-display text-3xl text-stone-900 font-light">
              {isLoading ? <div className="w-8 h-8 bg-cream-200 animate-pulse" /> : card.value}
            </div>
            <p className="font-body text-xs text-stone-400 tracking-widest uppercase mt-1">{card.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Quick actions */}
        <div className="bg-white border border-cream-200 p-8">
          <h2 className="font-display text-xl text-stone-900 mb-6">Quick Actions</h2>
          <div className="space-y-3">
            <Link to="/admin/projects/new" className="flex items-center gap-3 p-4 border border-cream-200 hover:border-gold transition-colors group">
              <Plus size={16} className="text-gold" />
              <span className="font-body text-sm text-stone-600 group-hover:text-gold transition-colors">Add New Project</span>
              <ArrowRight size={14} className="ml-auto text-stone-300 group-hover:text-gold transition-colors" />
            </Link>
            <Link to="/admin/leads" className="flex items-center gap-3 p-4 border border-cream-200 hover:border-gold transition-colors group">
              <Users size={16} className="text-gold" />
              <span className="font-body text-sm text-stone-600 group-hover:text-gold transition-colors">View All Leads</span>
              <ArrowRight size={14} className="ml-auto text-stone-300 group-hover:text-gold transition-colors" />
            </Link>
            <Link to="/projects" target="_blank" className="flex items-center gap-3 p-4 border border-cream-200 hover:border-gold transition-colors group">
              <FolderOpen size={16} className="text-gold" />
              <span className="font-body text-sm text-stone-600 group-hover:text-gold transition-colors">View Live Website</span>
              <ArrowRight size={14} className="ml-auto text-stone-300 group-hover:text-gold transition-colors" />
            </Link>
          </div>
        </div>

        {/* Recent leads */}
        <div className="bg-white border border-cream-200 p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-xl text-stone-900">Recent Inquiries</h2>
            <Link to="/admin/leads" className="font-body text-xs text-gold tracking-widest uppercase hover:underline">View all</Link>
          </div>
          {isLoading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => <div key={i} className="h-14 bg-cream-100 animate-pulse" />)}
            </div>
          ) : recentLeads.length === 0 ? (
            <p className="font-body text-sm text-stone-400 text-center py-8">No inquiries yet.</p>
          ) : (
            <div className="divide-y divide-cream-200">
              {recentLeads.map(lead => (
                <div key={lead._id} className="py-4 flex items-center justify-between">
                  <div>
                    <p className="font-body text-sm text-stone-900">{lead.name}</p>
                    <p className="font-body text-xs text-stone-400">{lead.propertyType} · {lead.budgetRange}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-body ${statusColors[lead.status]}`}>{lead.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
