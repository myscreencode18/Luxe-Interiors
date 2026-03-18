// import { Routes, Route, useLocation } from 'react-router-dom'
// import { AnimatePresence } from 'framer-motion'
// import { useEffect } from 'react'
// import Layout from './components/layout/Layout'
// import HomePage from './pages/HomePage'
// import ProjectsPage from './pages/ProjectsPage'
// import ProjectDetailPage from './pages/ProjectDetailPage'
// import AboutPage from './pages/AboutPage'
// import ServicesPage from './pages/ServicesPage'
// import ProcessPage from './pages/ProcessPage'
// import ContactPage from './pages/ContactPage'
// import AdminLayout from './components/layout/AdminLayout'
// import AdminDashboard from './pages/admin/AdminDashboard'
// import AdminProjects from './pages/admin/AdminProjects'
// import AdminProjectForm from './pages/admin/AdminProjectForm'
// import AdminLeads from './pages/admin/AdminLeads'
// import AdminLogin from './pages/admin/AdminLogin'
// import ProtectedRoute from './components/common/ProtectedRoute'
// import CustomCursor from './components/common/CustomCursor'
// import ScrollToTop from './components/common/ScrollToTop'
// import SmoothScroll from './components/common/SmoothScroll'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/layout/Layout'
import HomePage from './pages/HomePage'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import ProcessPage from './pages/ProcessPage'
import ContactPage from './pages/ContactPage'
import AdminLayout from './components/layout/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProjects from './pages/admin/AdminProjects'
import AdminProjectForm from './pages/admin/AdminProjectForm'
import AdminLeads from './pages/admin/AdminLeads'
import AdminLogin from './pages/admin/AdminLogin'
import ScrollToTop, { ProtectedRoute } from './components/common/ScrollToTop'
import CustomCursor from './components/common/CustomCursor'
import SmoothScroll from './components/common/SmoothScroll'
export default function App() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')

  return (
    <>
      {!isAdmin && <CustomCursor />}
      <SmoothScroll />
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Public routes */}
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/process" element={<ProcessPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>

          {/* Admin routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/projects" element={<AdminProjects />} />
            <Route path="/admin/projects/new" element={<AdminProjectForm />} />
            <Route path="/admin/projects/edit/:id" element={<AdminProjectForm />} />
            <Route path="/admin/leads" element={<AdminLeads />} />
          </Route>
        </Routes>
      </AnimatePresence>
    </>
  )
}
