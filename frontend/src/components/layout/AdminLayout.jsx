import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, FolderOpen, Users, LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useAuthStore } from '../../context/authStore'

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Projects', href: '/admin/projects', icon: FolderOpen },
  { label: 'Leads', href: '/admin/leads', icon: Users },
]

export default function AdminLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => { logout(); navigate('/admin/login') }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-8 border-b border-cream-50/10">
        <Link to="/" className="font-display text-2xl text-cream-50 tracking-widest">
          LUXE<span className="text-gold">.</span>
        </Link>
        <p className="font-body text-xs text-cream-50/40 mt-1 tracking-widest uppercase">Studio Admin</p>
      </div>
      <nav className="flex-1 p-6 space-y-1">
        {navItems.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            to={href}
            className={`flex items-center gap-3 px-4 py-3 font-body text-sm transition-all duration-200 ${
              location.pathname === href
                ? 'bg-gold/20 text-gold border-l-2 border-gold'
                : 'text-cream-50/60 hover:text-cream-50 hover:bg-cream-50/5'
            }`}
          >
            <Icon size={16} />
            {label}
          </Link>
        ))}
      </nav>
      <div className="p-6 border-t border-cream-50/10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
            <span className="text-gold text-xs font-body">{user?.name?.[0] || 'A'}</span>
          </div>
          <div>
            <p className="font-body text-sm text-cream-50">{user?.name || 'Admin'}</p>
            <p className="font-body text-xs text-cream-50/40">{user?.role}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="flex items-center gap-2 text-cream-50/60 hover:text-gold transition-colors font-body text-sm w-full">
          <LogOut size={14} /> Logout
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-cream-50 flex">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-64 bg-stone-900 flex-col fixed left-0 top-0 h-full z-40">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-64 bg-stone-900">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 md:ml-64 flex flex-col">
        {/* Mobile topbar */}
        <div className="md:hidden flex items-center justify-between p-4 bg-stone-900 text-cream-50">
          <Link to="/" className="font-display text-xl tracking-widest">LUXE<span className="text-gold">.</span></Link>
          <button onClick={() => setSidebarOpen(true)}><Menu size={20} /></button>
        </div>
        <main className="flex-1 p-6 md:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
