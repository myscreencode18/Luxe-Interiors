import { useEffect } from 'react'
import { useLocation, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuthStore } from '../../context/authStore'

export function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default ScrollToTop

export function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuthStore()
  const token = localStorage.getItem('luxe_token')
  if (!isAuthenticated && !token) return <Navigate to="/admin/login" replace />
  return children
}

export const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.77, 0, 0.175, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.4, ease: [0.77, 0, 0.175, 1] } }
}

export function PageTransition({ children }) {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit">
      {children}
    </motion.div>
  )
}

export function RevealOnScroll({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function RevealText({ text, className = '', delay = 0 }) {
  return (
    <motion.span
      initial={{ clipPath: 'inset(0 100% 0 0)' }}
      whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1], delay }}
      className={`inline-block ${className}`}
    >
      {text}
    </motion.span>
  )
}
