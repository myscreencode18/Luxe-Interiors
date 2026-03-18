import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Trash2, ChevronDown, Search, Phone, Mail, MapPin } from 'lucide-react'
import toast from 'react-hot-toast'
import { leadsApi } from '../../utils/api'

const STATUS = ['new', 'contacted', 'qualified', 'closed']
const STATUS_COLORS = {
  new: 'bg-blue-50 text-blue-700 border-blue-200',
  contacted: 'bg-amber-50 text-amber-700 border-amber-200',
  qualified: 'bg-green-50 text-green-700 border-green-200',
  closed: 'bg-stone-100 text-stone-500 border-stone-200',
}

export default function AdminLeads() {
  const qc = useQueryClient()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [expanded, setExpanded] = useState(null)

  const { data, isLoading } = useQuery({
    queryKey: ['leads', filter],
    queryFn: () => leadsApi.getAll(filter !== 'all' ? { status: filter } : {}),
  })

  const updateStatus = useMutation({
    mutationFn: ({ id, status }) => leadsApi.update(id, { status }),
    onSuccess: () => { qc.invalidateQueries(['leads']); qc.invalidateQueries(['dashboard-stats']); toast.success('Status updated') },
    onError: () => toast.error('Update failed'),
  })

  const deleteLead = useMutation({
    mutationFn: (id) => leadsApi.delete(id),
    onSuccess: () => { qc.invalidateQueries(['leads']); toast.success('Lead deleted') },
  })

  const leads = data?.data?.data || []
  const filtered = leads.filter(l =>
    !search || l.name.toLowerCase().includes(search.toLowerCase()) || l.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="font-body text-xs text-stone-400 tracking-widest uppercase mb-1">CRM</p>
          <h1 className="font-display text-4xl text-stone-900 font-light">Inquiries</h1>
        </div>
        <div className="font-body text-sm text-stone-400">
          {filtered.length} {filtered.length === 1 ? 'lead' : 'leads'}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            className="w-full border border-cream-200 pl-10 pr-4 py-3 font-body text-sm outline-none focus:border-gold transition-colors"
            placeholder="Search by name or email..." />
        </div>
        <div className="flex gap-2">
          {['all', ...STATUS].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-4 py-2 font-body text-xs tracking-widest uppercase transition-colors ${
                filter === s ? 'bg-gold text-cream-50' : 'border border-cream-200 text-stone-400 hover:border-gold hover:text-gold'
              }`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => <div key={i} className="h-20 bg-cream-100 animate-pulse" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-24 bg-white border border-cream-200">
          <p className="font-display text-2xl text-stone-300">No inquiries found</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((lead, i) => (
            <motion.div key={lead._id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              className="bg-white border border-cream-200 overflow-hidden">
              {/* Lead row */}
              <div className="grid grid-cols-12 gap-4 px-6 py-5 items-center cursor-pointer hover:bg-cream-50/50 transition-colors"
                onClick={() => setExpanded(expanded === lead._id ? null : lead._id)}>
                <div className="col-span-1">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                    <span className="font-display text-gold text-sm">{lead.name[0]}</span>
                  </div>
                </div>
                <div className="col-span-4">
                  <p className="font-body text-sm font-medium text-stone-900">{lead.name}</p>
                  <p className="font-body text-xs text-stone-400">{lead.email}</p>
                </div>
                <div className="col-span-3 hidden md:block">
                  <p className="font-body text-xs text-stone-500">{lead.propertyType || '—'} · {lead.propertySize || '—'}</p>
                  <p className="font-body text-xs text-stone-400">{lead.budgetRange || '—'}</p>
                </div>
                <div className="col-span-2">
                  <span className={`px-2 py-1 text-xs font-body border rounded-sm ${STATUS_COLORS[lead.status]}`}>
                    {lead.status}
                  </span>
                </div>
                <div className="col-span-2 flex items-center justify-end gap-2">
                  <select
                    value={lead.status}
                    onClick={e => e.stopPropagation()}
                    onChange={e => updateStatus.mutate({ id: lead._id, status: e.target.value })}
                    className="border border-cream-200 text-xs font-body px-2 py-1 outline-none focus:border-gold cursor-pointer"
                  >
                    {STATUS.map(s => <option key={s}>{s}</option>)}
                  </select>
                  <button onClick={e => { e.stopPropagation(); if (window.confirm('Delete this lead?')) deleteLead.mutate(lead._id) }}
                    className="text-stone-200 hover:text-red-500 transition-colors p-1">
                    <Trash2 size={13} />
                  </button>
                  <ChevronDown size={14} className={`text-stone-300 transition-transform ${expanded === lead._id ? 'rotate-180' : ''}`} />
                </div>
              </div>

              {/* Expanded details */}
              {expanded === lead._id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-t border-cream-200 px-6 py-6 bg-cream-50/50"
                >
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    {[
                      [Phone, 'Phone', lead.phone],
                      [Mail, 'Email', lead.email],
                      [MapPin, 'Location', lead.location || '—'],
                      [null, 'Timeline', lead.timeline || '—'],
                    ].map(([Icon, label, val]) => (
                      <div key={label}>
                        <p className="label-sm text-stone-400 mb-1">{label}</p>
                        <p className="font-body text-sm text-stone-700 flex items-center gap-2">
                          {Icon && <Icon size={12} className="text-gold" />}{val}
                        </p>
                      </div>
                    ))}
                  </div>
                  {lead.message && (
                    <div>
                      <p className="label-sm text-stone-400 mb-2">Message</p>
                      <p className="font-body text-sm text-stone-600 leading-relaxed bg-white border border-cream-200 p-4 max-w-2xl">
                        {lead.message}
                      </p>
                    </div>
                  )}
                  <p className="font-body text-xs text-stone-300 mt-4">
                    Submitted {new Date(lead.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
