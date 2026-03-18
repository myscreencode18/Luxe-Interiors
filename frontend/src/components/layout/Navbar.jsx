import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Projects', href: '/projects' },
  { label: 'Services', href: '/services' },
  { label: 'Process', href: '/process' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  const navBg = scrolled
    ? 'bg-cream-50/95 backdrop-blur-md border-b border-cream-200'
    : isHome ? 'bg-transparent' : 'bg-cream-50/95 backdrop-blur-md border-b border-cream-200'

  const textColor = scrolled || !isHome ? 'text-stone-900' : 'text-cream-50'
  const logoColor = scrolled || !isHome ? 'text-stone-900' : 'text-cream-50'

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}>
        <div className="container-luxe">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className={`font-display text-2xl font-light tracking-widest transition-colors duration-300 ${logoColor}`}>
              LUXE<span className="text-gold">.</span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-10">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`font-body text-xs tracking-widest uppercase transition-colors duration-300 relative group ${textColor}`}
                >
                  {link.label}
                  <span className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${location.pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <Link to="/contact" className={`hidden md:block btn-primary text-xs py-3 px-7 ${scrolled || !isHome ? '' : 'border-cream-50 text-cream-50'}`}>
              <span>Start a Project</span>
            </Link>

            {/* Mobile menu button */}
            <button onClick={() => setMenuOpen(true)} className={`md:hidden ${textColor}`}>
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-stone-900 flex flex-col"
          >
            <div className="container-luxe flex justify-between items-center h-20">
              <Link to="/" className="font-display text-2xl font-light text-cream-50 tracking-widest">
                LUXE<span className="text-gold">.</span>
              </Link>
              <button onClick={() => setMenuOpen(false)} className="text-cream-50">
                <X size={22} />
              </button>
            </div>
            <div className="flex-1 flex flex-col justify-center container-luxe gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <Link to={link.href} className="font-display text-4xl font-light text-cream-50 hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                <Link to="/contact" className="btn-primary mt-4 inline-flex">
                  <span>Start a Project</span>
                </Link>
              </motion.div>
            </div>
            <div className="container-luxe pb-10 text-cream-50/40 font-body text-xs tracking-widest">
              © 2024 Luxe Interiors Studio
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
